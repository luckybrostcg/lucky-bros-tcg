$siteRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8080/')
$listener.Start()
Write-Output 'Local server listening on http://localhost:8080/'

$mimeTypes = @{
    '.css'  = 'text/css'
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
