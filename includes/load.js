(function () {
  // ---------- Loading screen: hide when page fully loaded (loader HTML is first in body on each page) ----------
  function hideLoader() {
    var loader = document.getElementById('pageLoader');
    if (!loader || !loader.parentNode) return;
    loader.style.opacity = '0';
    setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 350);
  }
  if (document.readyState === 'complete') hideLoader();
  else window.addEventListener('load', hideLoader);

  // ---------- Header / footer and nav ----------
  function setActiveNav() {
    var page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.remove('text-orange-600', 'border-b-2', 'border-orange-500');
      if (a.getAttribute('data-page') === page) a.classList.add('text-orange-600', 'border-b-2', 'border-orange-500');
    });
    document.querySelectorAll('.nav-link-mobile').forEach(function (a) {
      a.classList.remove('text-orange-600');
      if (a.getAttribute('data-page') === page) a.classList.add('text-orange-600');
    });
  }

  function initMobileMenu() {
    var menuBtn = document.getElementById('menuBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    if (!menuBtn || !mobileMenu) return;
    menuBtn.addEventListener('click', function () { mobileMenu.classList.toggle('hidden'); });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { mobileMenu.classList.add('hidden'); });
    });
  }

  var headerEl = document.getElementById('header-placeholder');
  var footerEl = document.getElementById('footer-placeholder');

  if (headerEl) {
    fetch('includes/header.html').then(function (r) { return r.text(); }).then(function (html) {
      headerEl.outerHTML = html;
      setActiveNav();
      initMobileMenu();
    });
  }

  if (footerEl) {
    fetch('includes/footer.html').then(function (r) { return r.text(); }).then(function (html) {
      footerEl.outerHTML = html;
    });
  }
})();
