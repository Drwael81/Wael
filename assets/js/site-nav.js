/* site-nav.js — زرار قائمة الموبايل لكل الصفحات (نفس سلوك الرئيسية) */
(function () {
  'use strict';

  function init() {
    var nav = document.querySelector('.site-header .main-nav') || document.querySelector('.main-nav');
    if (!nav) return;
    if (!nav.id) nav.id = 'mainNav';

    var btn = document.querySelector('.nav-toggle');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-toggle';
      btn.id = 'navToggle';
      btn.innerHTML = '<span></span>';
      var host = document.querySelector('.site-header-inner') || nav.parentNode;
      var credit = host.querySelector('.credit');
      if (credit) host.insertBefore(btn, credit); else host.appendChild(btn);
    }
    btn.setAttribute('aria-label', 'القائمة');
    btn.setAttribute('aria-controls', nav.id);
    if (!btn.hasAttribute('aria-expanded')) btn.setAttribute('aria-expanded', 'false');

    function isOpen() { return document.body.classList.contains('nav-open'); }
    function setOpen(o) {
      document.body.classList.toggle('nav-open', o);
      btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    }

    btn.addEventListener('click', function (e) { e.preventDefault(); setOpen(!isOpen()); });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (a) setOpen(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setOpen(false); });
    document.addEventListener('click', function (e) {
      if (!isOpen()) return;
      if (btn.contains(e.target) || nav.contains(e.target)) return;
      setOpen(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080 && isOpen()) setOpen(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
