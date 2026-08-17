/* Etornam Akpagloh — portfolio
   Two behaviours only: navbar state on scroll, and reveal-on-scroll.
   Plus a mobile menu toggle. No cursor tracking. */

(function () {
  'use strict';

  /* ── Navbar background on scroll ── */
  var navbar = document.getElementById('navbar');
  if (navbar) {
    var setNavState = function () {
      navbar.classList.toggle('scrolled', window.scrollY > 32);
    };
    setNavState();
    window.addEventListener('scroll', setNavState, { passive: true });
  }

  /* ── Mobile menu ── */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  if (toggle && links) {
    var closeMenu = function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close after choosing a destination, or on Escape.
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ── Reveal on scroll ──
     If IntersectionObserver is unavailable, show everything immediately
     rather than leaving content invisible. */
  var revealEls = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(function (el) { observer.observe(el); });
})();
