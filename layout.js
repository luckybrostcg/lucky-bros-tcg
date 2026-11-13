// Shared Tailwind brand colors
tailwind.config = {
  theme: {
    extend: {
      colors: {
        lucky: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        }
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navLinks = [
    { href: 'index.html', label: 'Home' },
    { href: 'menu.html', label: 'The Menu' },
    { href: 'singles.html', label: 'Singles Inventory' },
    { href: 'bulk.html', label: 'Sell Bulk' },
    { href: 'index.html#events', label: 'Live Events' }
  ];

  const desktopLinksHTML = navLinks.map(link => {
    const isActive = currentPage === link.href;
    const classes = isActive
      ? 'text-lucky-600 font-bold text-sm border-b-2 border-lucky-600 py-1'
      : 'text-gray-600 hover:text-lucky-600 font-medium text-sm transition-colors';
    return `<a href="${link.href}" class="${classes}">${link.label}</a>`;
  }).join('');

  const mobileLinksHTML = navLinks.map(link => {
    const isActive = currentPage === link.href;
    const classes = isActive
      ? 'block px-3 py-2 rounded-xl bg-lucky-50 text-lucky-700 font-bold text-sm'
      : 'block px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50 font-medium text-sm';
    return `<a href="${link.href}" class="${classes}">${link.label}</a>`;
  }).join('');

  const navContainer = document.getElementById('site-nav');
  if (navContainer) {
    navContainer.innerHTML = `
      <nav class="bg-white shadow-sm sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16 items-center">
            <a href="index.html" class="flex-shrink-0 flex items-center gap-2">
              <i class="fa-solid fa-clover text-lucky-600 text-2xl"></i>
              <span class="font-extrabold text-xl tracking-tight text-gray-900">Lucky Bros <span class="text-lucky-600">TCG</span></span>
            </a>
            <div class="hidden md:flex space-x-6 items-center">
              ${desktopLinksHTML}
              <a href="tel:4175403329" class="bg-lucky-600 hover:bg-lucky-700 text-white px-5 py-2 rounded-full font-bold text-sm transition-colors shadow-md flex items-center gap-2">
                <i class="fa-solid fa-store"></i> Order Ahead
              </a>
            </div>
            <button id="mobileMenuBtn" type="button" class="md:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100" aria-label="Toggle Menu">
              <i class="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        <div id="mobileMenuDrawer" class="hidden md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          ${mobileLinksHTML}
          <div class="pt-2">
            <a href="tel:4175403329" class="w-full bg-lucky-600 hover:bg-lucky-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow flex items-center justify-center gap-2">
              <i class="fa-solid fa-store"></i> Order Ahead
            </a>
          </div>
        </div>
      </nav>
    `;

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileMenuDrawer').classList.toggle('hidden');
    });
  }

  const footerContainer = document.getElementById('site-footer');
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer class="bg-white border-t border-gray-200 py-8 mt-auto">
        <div class="max-w-7xl mx-auto px-4 text-center">
          <div class="flex justify-center items-center gap-2 mb-3">
            <i class="fa-solid fa-clover text-lucky-500"></i>
            <span class="font-extrabold text-lg text-gray-900">Lucky Bros <span class="text-lucky-500">TCG</span></span>
          </div>
          <div class="flex flex-wrap justify-center gap-4 text-xs font-semibold text-gray-500 mb-4">
            <a href="index.html" class="hover:text-lucky-600">Home</a>
            <a href="menu.html" class="hover:text-lucky-600">Cafe Menu</a>
            <a href="singles.html" class="hover:text-lucky-600">Singles Inventory</a>
            <a href="bulk.html" class="hover:text-lucky-600">Sell Your Bulk</a>
          </div>
          <p class="text-gray-500 text-sm">© 2026 Lucky Bros TCG. All rights reserved.</p>
        </div>
      </footer>
    `;
  }
});