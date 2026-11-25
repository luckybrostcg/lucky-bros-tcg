// Shared Tailwind brand colors mapped to the Luxury Editorial Gold palette
tailwind.config = {
  theme: {
    extend: {
      colors: {
        lucky: {
          50: '#F7F3EB',
          100: '#EDE4D3',
          500: '#D5C3A1',
          600: '#C4AE84',
          700: '#A89166',
          800: '#85704A',
        },
        noir: {
          950: '#0D0D0D',
          900: '#121212',
          850: '#181818',
          800: '#202020',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Montserrat"', 'sans-serif'],
      }
    }
  }
};

// Inject Editorial Typography & Dark Matte Theme Overrides across all pages
(function injectEditorialTheme() {
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Montserrat:wght@300;400;500;600&display=swap';
  document.head.appendChild(fontLink);

  const style = document.createElement('style');
  style.textContent = `
    :root {
      --bg-canvas: #121212;
      --bg-surface: #181818;
      --text-gold: #D5C3A1;
      --text-ivory: #EAE6DF;
      --text-stone: #9E988E;
      --border-hairline: rgba(213, 195, 161, 0.22);
    }

    * {
      border-radius: 0px !important;
    }

    html, body {
      background-color: var(--bg-canvas) !important;
      color: var(--text-ivory) !important;
      font-family: 'Montserrat', sans-serif !important;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, h3, .editorial-serif {
      font-family: 'Cormorant Garamond', Georgia, serif !important;
      color: var(--text-gold);
      font-weight: 400;
    }

    /* Smoothly adapt existing light-mode Tailwind cards/sections on inner pages */
    .bg-white, .bg-gray-50, .bg-gray-100 {
      background-color: var(--bg-surface) !important;
      color: var(--text-ivory) !important;
    }

    .text-gray-900, .text-gray-800 {
      color: var(--text-gold) !important;
    }

    .text-gray-700, .text-gray-600, .text-gray-500 {
      color: var(--text-stone) !important;
    }

    .border-gray-100, .border-gray-200, .border-gray-300 {
      border-color: var(--border-hairline) !important;
    }

    input, select, textarea {
      background-color: #121212 !important;
      color: var(--text-ivory) !important;
      border-color: var(--border-hairline) !important;
    }

    input::placeholder, textarea::placeholder {
      color: #6E6961 !important;
    }

    /* Editorial Navigation Links */
    .ed-nav-link {
      font-family: 'Montserrat', sans-serif;
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--text-stone);
      transition: color 0.25s ease;
      white-space: nowrap;
    }

    .ed-nav-link:hover,
    .ed-nav-link.active {
      color: var(--text-gold);
    }

    .ed-nav-link.active {
      border-bottom: 1px solid var(--text-gold);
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
    { href: 'tel:4175403329', label: 'Order Ahead' },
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
        ? 'block py-2.5 text-xs uppercase tracking-[0.22em] text-[#D5C3A1] border-l-2 border-[#D5C3A1] pl-3'
        : 'block py-2.5 text-xs uppercase tracking-[0.22em] text-[#9E988E] hover:text-[#D5C3A1] pl-3';
      return `<a href="${link.href}" class="${classes}">${link.label}</a>`;
    })
    .join('');

  const navContainer = document.getElementById('site-nav');
  if (navContainer) {
    navContainer.innerHTML = `
      <header class="bg-[#121212]/95 backdrop-blur-sm sticky top-0 z-50 border-b border-[#D5C3A1]/15">
        <div class="max-w-6xl mx-auto px-6 py-6 md:py-8">
          <!-- Desktop Split Editorial Header -->
          <div class="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-8">
            <nav class="flex items-center justify-end gap-8">
              ${renderDesktopGroup(leftLinks)}
            </nav>

            <a href="index.html" class="text-center group px-4">
              <span class="block font-serif text-3xl lg:text-4xl tracking-[0.16em] text-[#D5C3A1] uppercase leading-none">
                Lucky Bros TCG
              </span>
              <span class="block font-script text-xl lg:text-2xl text-[#9E988E] mt-1 tracking-normal">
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
              <span class="block font-serif text-xl tracking-[0.14em] text-[#D5C3A1] uppercase leading-none">
                Lucky Bros TCG
              </span>
              <span class="block font-script text-base text-[#9E988E] mt-0.5">
                curated cards &amp; craft cafe
              </span>
            </a>

            <button
              id="mobileMenuBtn"
              type="button"
              class="p-2 text-[#D5C3A1] border border-[#D5C3A1]/25 hover:border-[#D5C3A1]"
              aria-label="Toggle Menu"
            >
              <i class="fa-solid fa-bars text-base"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobileMenuDrawer" class="hidden md:hidden bg-[#121212] border-t border-[#D5C3A1]/15 px-6 py-5 space-y-2">
          ${mobileLinksHTML}
          <div class="pt-4 mt-3 border-t border-[#D5C3A1]/15">
            <a
              href="tel:4175403329"
              class="block text-center py-3 border border-[#D5C3A1] text-[#D5C3A1] hover:bg-[#D5C3A1] hover:text-[#121212] text-xs uppercase tracking-[0.22em] transition-colors"
            >
              Order Ahead &bull; (417) 540-3329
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
      <footer class="bg-[#121212] border-t border-[#D5C3A1]/20 py-14 mt-auto">
        <div class="max-w-5xl mx-auto px-6 text-center">
          <a href="index.html" class="inline-block mb-6">
            <span class="block font-serif text-2xl tracking-[0.16em] text-[#D5C3A1] uppercase">
              Lucky Bros TCG
            </span>
            <span class="block font-script text-lg text-[#9E988E] mt-0.5">
              curated cards &amp; craft cafe
            </span>
          </a>

          <div class="flex flex-wrap justify-center gap-8 mb-8">
            <a href="index.html" class="ed-nav-link">Home</a>
            <a href="menu.html" class="ed-nav-link">Cafe Menu</a>
            <a href="singles.html" class="ed-nav-link">Singles Inventory</a>
            <a href="bulk.html" class="ed-nav-link">Sell Your Bulk</a>
          </div>

          <p class="text-[#9E988E] text-[11px] uppercase tracking-[0.2em]">
            &copy; 2026 Lucky Bros TCG &mdash; All Rights Reserved
          </p>
        </div>
      </footer>
    `;
  }
});