/* ============================================================
   Site Enhancements — تحسينات واجهة عامة لكل الصفحات
   1) شريط تقدم القراءة أعلى الصفحة
   2) زر العودة لأعلى
   3) ظل الهيدر عند التمرير
   4) أنيميشن ظهور تدريجي للعناصر عند دخولها الشاشة
   كل حاجة هنا اختيارية وآمنة: لو الـ JS فشل الموقع يفضل شغال عادي.
   ============================================================ */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- 1) شريط تقدم القراءة ---- */
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  /* ---- 2) زر العودة لأعلى + زر النزول لآخر الصفحة ---- */
  var toTop = document.createElement('a');
  toTop.href = '#top';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'العودة لأعلى');
  toTop.textContent = '↑';
  document.body.appendChild(toTop);

  var toBottom = document.createElement('a');
  toBottom.href = '#bottom';
  toBottom.className = 'to-top to-bottom';
  toBottom.setAttribute('aria-label', 'الانتقال لآخر الصفحة');
  toBottom.textContent = '⬇';
  document.body.appendChild(toBottom);
  document.body.appendChild(document.createElement('a')).id = 'bottom';

  /* ---- 3 + 1) معالجة التمرير (مجمّعة في rAF واحدة) ---- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var scrollTop = window.scrollY || docEl.scrollTop || 0;
      var max = (docEl.scrollHeight - window.innerHeight) || 1;
      var p = Math.min(Math.max(scrollTop / max, 0), 1);

      progress.style.setProperty('--progress', p.toFixed(4));
      toTop.classList.toggle('show', scrollTop > 300);
      toBottom.classList.toggle('show', scrollTop < max - 8);
      document.body.classList.toggle('scrolled', scrollTop > 8);

      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  toBottom.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: docEl.scrollHeight, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---- 4) ظهور تدريجي عند التمرير ---- */
  if (!('IntersectionObserver' in window) || reduceMotion) return;

  var targets = [
    '.experiment',
    '.path-card',
    '.cat-card',
    '.lesson-card',
    '.quiz-card',
    '.section-divider',
    '.jump-nav',
    '.conclusion',
    '.coming-soon'
  ].join(',');

  var nodes = document.querySelectorAll(targets);
  if (!nodes.length) return;

  docEl.classList.add('reveal-on');

  Array.prototype.forEach.call(nodes, function (el) {
    el.classList.add('reveal');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });

  Array.prototype.forEach.call(nodes, function (el) { io.observe(el); });
})();

/* ---- 5) رابط صفحة "امتحانات المحافظات" في منيو الموقع ---- */
/* يتضاف تلقائيًا لكل الصفحات اللي فيها .main-nav، ولو الرابط موجود أصلاً مش بيتكرر. */
(function () {
  'use strict';
  try {
    var nav = document.querySelector('.main-nav');
    if (!nav) return;

    if (!nav.querySelector('a[href="exams.html"]')) {
      var link = document.createElement('a');
      link.href = 'exams.html';
      link.textContent = '📄 امتحانات المحافظات';
      var anchor = nav.querySelector('a[href="quizzes.html"]');
      if (anchor && anchor.parentNode === nav) {
        nav.insertBefore(link, anchor.nextSibling);
      } else {
        nav.appendChild(link);
      }
    }

    /* على الموبايل المنيو بيتزحلق أفقيًا: نقرّب اللينك النشط للنص عشان يبان */
    var active = nav.querySelector('a.active');
    if (active && nav.scrollWidth > nav.clientWidth + 4) {
      try { active.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e2) {}
    }

    /* المنيو بقى أطول: نخلي الصف يلف جوه نفسه بدل ما يطلع برا الشاشة على الديسكتوب */
    var style = document.createElement('style');
    style.textContent =
      '@media (min-width:1117px){' +
        '.site-header-inner{height:auto; min-height:56px; padding:7px 0 9px; flex-wrap:wrap; row-gap:2px;}' +
        '.credit{order:2;}' +
        '.main-nav{order:3; width:100%; justify-content:center; flex-wrap:wrap; row-gap:2px;}' +
      '}';
    document.head.appendChild(style);
  } catch (e) { /* لو حصل أي خطأ الموقع يفضل شغال عادي */ }
})();
