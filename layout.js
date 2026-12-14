// Shared Tailwind colors and fonts from the original site
tailwind.config = {
  theme: {
    extend: {
      colors: {
        lucky: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        },
        noir: {
          950: '#0D0D0D',
          900: '#121212',
          850: '#181818',
          800: '#202020',
        }
      },
      fontFamily: {
        serif: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        script: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      }
    }
  }
};

// Apply friendly typography and the green palette while preserving dark surfaces
(function injectEditorialTheme() {
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap';
  document.head.appendChild(fontLink);

  const style = document.createElement('style');
  style.textContent = `
    :root {
      --bg-canvas: #121212;
      --bg-surface: #181818;
      --text-brand: #10B981;
      --text-primary: #F3F4F6;
      --text-muted: #9CA3AF;
      --border-accent: rgba(16, 185, 129, 0.22);
    }

    * {
      border-radius: 0px !important;
    }

    html, body {
      background-color: var(--bg-canvas) !important;
      color: var(--text-primary) !important;
      font-family: Nunito, ui-rounded, system-ui, sans-serif !important;
      font-size: 1.0625rem;
      font-weight: 500;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, h4, .editorial-serif {
      font-family: Nunito, ui-rounded, system-ui, sans-serif !important;
      color: var(--text-brand);
      font-weight: 900 !important;
      letter-spacing: -0.02em;
    }

    h1 {
      font-size: clamp(2.5rem, 5vw, 4rem) !important;
      line-height: 1.05;
    }

    h2 {
      font-size: clamp(1.875rem, 3.8vw, 2.75rem) !important;
      line-height: 1.1;
    }

    h3 {
      font-size: clamp(1.5rem, 2.6vw, 2rem) !important;
      line-height: 1.15;
    }

    h4 {
      font-size: clamp(1.25rem, 2vw, 1.5rem) !important;
      line-height: 1.2;
    }

    .text-xs {
      font-size: 0.875rem !important;
    }

    .text-sm {
      font-size: 1rem !important;
    }

    .text-base {
      font-size: 1.125rem !important;
    }

    .text-lg {
      font-size: 1.25rem !important;
    }

    .font-light {
      font-weight: 500 !important;
    }

    /* Smoothly adapt existing light-mode Tailwind cards/sections on inner pages */
    .bg-white, .bg-gray-50, .bg-gray-100 {
      background-color: var(--bg-surface) !important;
      color: var(--text-primary) !important;
    }

    .text-gray-900, .text-gray-800 {
      color: var(--text-primary) !important;
    }

    .text-gray-700, .text-gray-600, .text-gray-500 {
      color: var(--text-muted) !important;
    }

    .border-gray-100, .border-gray-200, .border-gray-300 {
      border-color: var(--border-accent) !important;
    }

    input, select, textarea {
      background-color: #121212 !important;
      color: var(--text-primary) !important;
      border-color: var(--border-accent) !important;
    }

    input::placeholder, textarea::placeholder {
      color: #6B7280 !important;
    }

    /* Editorial Navigation Links */
    .ed-nav-link {
      font-family: Nunito, ui-rounded, system-ui, sans-serif;
      font-size: 0.8rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--text-muted);
      transition: color 0.25s ease;
      white-space: nowrap;
    }

    .ed-nav-link:hover,
    .ed-nav-link.active {
      color: var(--text-brand);
    }

    .ed-nav-link.active {
      border-bottom: 1px solid var(--text-brand);
      padding-bottom: 3px;
    }
  `;
  document.head.appendChild(style);
})();

document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const leftLinks = [
    { href: 'index.html', label: 'Home' },
    { href: 'singles.html', label: 'Singles' },
    { href: 'bulk.html', label: 'Sell Bulk' },
  ];

  const rightLinks = [
    { href: 'menu.html', label: 'The Menu' },
    { href: 'index.html#events', label: 'Events' },
    { href: 'tel:9189285223', label: 'Order Ahead' },
  ];

  const allMobileLinks = [
    { href: 'index.html', label: 'Home' },
    { href: 'singles.html', label: 'Singles Inventory' },
    { href: 'bulk.html', label: 'Sell Bulk' },
    { href: 'menu.html', label: 'The Menu' },
    { href: 'index.html#events', label: 'Live Events' },
  ];

  const renderDesktopGroup = (links) =>
    links
      .map((link) => {
        const isActive = currentPage === link.href;
        return `<a href="${link.href}" class="ed-nav-link ${isActive ? 'active' : ''}">${link.label}</a>`;
      })
      .join('');

  const mobileLinksHTML = allMobileLinks
    .map((link) => {
      const isActive = currentPage === link.href;
      const classes = isActive
        ? 'block py-2.5 text-sm font-extrabold uppercase tracking-[0.16em] text-[#10B981] border-l-2 border-[#10B981] pl-3'
        : 'block py-2.5 text-sm font-extrabold uppercase tracking-[0.16em] text-[#9CA3AF] hover:text-[#10B981] pl-3';
      return `<a href="${link.href}" class="${classes}">${link.label}</a>`;
    })
    .join('');

  const navContainer = document.getElementById('site-nav');
  if (navContainer) {
    navContainer.innerHTML = `
      <header class="bg-[#121212]/95 backdrop-blur-sm sticky top-0 z-50 border-b border-[#10B981]/15">
        <div class="max-w-6xl mx-auto px-6 py-6 md:py-8">
          <!-- Desktop Split Editorial Header -->
          <div class="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-8">
            <nav class="flex items-center justify-end gap-8">
              ${renderDesktopGroup(leftLinks)}
            </nav>

            <a href="index.html" class="text-center group px-4">
              <span class="block font-serif font-extrabold text-3xl lg:text-4xl tracking-[0.1em] text-[#10B981] uppercase leading-none">
                Lucky Bros TCG
              </span>
              <span class="block font-script font-semibold text-lg lg:text-xl text-[#9CA3AF] mt-1 tracking-normal">
                curated cards &amp; craft cafe
              </span>
            </a>

            <nav class="flex items-center justify-start gap-8">
              ${renderDesktopGroup(rightLinks)}
            </nav>
          </div>

          <!-- Mobile Header -->
          <div class="flex md:hidden items-center justify-between">
            <a href="index.html" class="text-left">
              <span class="block font-serif font-extrabold text-xl tracking-[0.08em] text-[#10B981] uppercase leading-none">
                Lucky Bros TCG
              </span>
              <span class="block font-script font-semibold text-sm text-[#9CA3AF] mt-0.5">
                curated cards &amp; craft cafe
              </span>
            </a>

            <button
              id="mobileMenuBtn"
              type="button"
              class="p-2 text-[#10B981] border border-[#10B981]/25 hover:border-[#10B981]"
              aria-label="Toggle Menu"
            >
              <i class="fa-solid fa-bars text-base"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobileMenuDrawer" class="hidden md:hidden bg-[#121212] border-t border-[#10B981]/15 px-6 py-5 space-y-2">
          ${mobileLinksHTML}
          <div class="pt-4 mt-3 border-t border-[#10B981]/15">
            <a
              href="tel:9189285223"
              class="block text-center py-3 border border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-[#121212] text-sm font-extrabold uppercase tracking-[0.16em] transition-colors"
            >
              Order Ahead &bull; (918) 928-5223
            </a>
          </div>
        </div>
      </header>
    `;

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileMenuDrawer').classList.toggle('hidden');
    });
  }

  const footerContainer = document.getElementById('site-footer');
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="bg-[#121212] border-t border-[#10B981]/20 py-14 mt-auto">
        <div class="max-w-5xl mx-auto px-6 text-center">
          <a href="index.html" class="inline-block mb-6">
            <span class="block font-serif font-extrabold text-2xl tracking-[0.1em] text-[#10B981] uppercase">
              Lucky Bros TCG
            </span>
            <span class="block font-script font-semibold text-base text-[#9CA3AF] mt-0.5">
              curated cards &amp; craft cafe
            </span>
          </a>

          <div class="flex flex-wrap justify-center gap-8 mb-8">
            <a href="index.html" class="ed-nav-link">Home</a>
            <a href="menu.html" class="ed-nav-link">Cafe Menu</a>
            <a href="singles.html" class="ed-nav-link">Singles Inventory</a>
            <a href="bulk.html" class="ed-nav-link">Sell Your Bulk</a>
          </div>

          <p class="text-[#9CA3AF] text-sm mb-6">
            Contact:
            <a href="mailto:hello@luckybrostcg.com" class="text-[#10B981] hover:underline">hello@luckybrostcg.com</a>
          </p>

          <p class="text-[#9CA3AF] text-[11px] uppercase tracking-[0.2em]">
            &copy; 2026 Lucky Bros TCG &mdash; All Rights Reserved
          </p>
        </div>
      </footer>
    `;
  }
});