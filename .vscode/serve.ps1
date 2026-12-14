param(
    [int]$Port = 8080
)

$siteRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Output "Local server listening on http://localhost:$Port/"

$mimeTypes = @{
    '.css'  = 'text/css'
    '.avif' = 'image/avif'
    '.gif'  = 'image/gif'
    '.html' = 'text/html'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.js'   = 'text/javascript'
    '.png'  = 'image/png'
    '.svg'  = 'image/svg+xml'
    '.webp' = 'image/webp'
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
        if ([string]::IsNullOrWhiteSpace($relativePath)) {
            $relativePath = 'index.html'
        }

        if ($relativePath -eq 'carousel-manifest.json') {
            $carouselDirectory = Join-Path $siteRoot 'carousel'
            $supportedExtensions = @('.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif')
            $photos = @()

            if (Test-Path -LiteralPath $carouselDirectory -PathType Container) {
                $photos = @(
                    Get-ChildItem -LiteralPath $carouselDirectory -File |
                        Where-Object { $supportedExtensions -contains $_.Extension.ToLowerInvariant() } |
                        Sort-Object Name |
                        ForEach-Object {
                            $caption = [System.IO.Path]::GetFileNameWithoutExtension($_.Name) -replace '[-_]+', ' '
                            $caption = [Globalization.CultureInfo]::InvariantCulture.TextInfo.ToTitleCase($caption)
                            [PSCustomObject]@{
                                src = '/carousel/' + [Uri]::EscapeDataString($_.Name)
                                alt = $caption
                                caption = $caption
                            }
                        }
                )
            }

            $json = ConvertTo-Json -InputObject $photos -Depth 3 -Compress
            $context.Response.StatusCode = 200
            $context.Response.ContentType = 'application/json; charset=utf-8'
            $context.Response.Headers['Cache-Control'] = 'no-store'
            $body = [Text.Encoding]::UTF8.GetBytes($json)
        }
        else {
            $filePath = [System.IO.Path]::GetFullPath((Join-Path $siteRoot $relativePath))
            $rootPrefix = $siteRoot.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
            if (-not $filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                $context.Response.StatusCode = 403
                $body = [Text.Encoding]::UTF8.GetBytes('Forbidden')
            }
            elseif (Test-Path -LiteralPath $filePath -PathType Container) {
                $filePath = Join-Path $filePath 'index.html'
                if (Test-Path -LiteralPath $filePath -PathType Leaf) {
                    $context.Response.StatusCode = 200
                    $context.Response.ContentType = $mimeTypes[[System.IO.Path]::GetExtension($filePath).ToLowerInvariant()]
                    $body = [System.IO.File]::ReadAllBytes($filePath)
                }
                else {
                    $context.Response.StatusCode = 404
                    $body = [Text.Encoding]::UTF8.GetBytes('Not Found')
                }
            }
            elseif (Test-Path -LiteralPath $filePath -PathType Leaf) {
                $context.Response.StatusCode = 200
                $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
                if ($mimeTypes.ContainsKey($extension)) {
                    $context.Response.ContentType = $mimeTypes[$extension]
                }
                else {
                    $context.Response.ContentType = 'application/octet-stream'
                }
                $body = [System.IO.File]::ReadAllBytes($filePath)
            }
            else {
                $context.Response.StatusCode = 404
                $body = [Text.Encoding]::UTF8.GetBytes('Not Found')
            }
        }

        $context.Response.ContentLength64 = $body.Length
        if ($context.Request.HttpMethod -ne 'HEAD') {
            $context.Response.OutputStream.Write($body, 0, $body.Length)
        }
        $context.Response.Close()
    }
}
finally {
    $listener.Stop()
    $listener.Close()
    Write-Output 'Local server stopped.'
}
