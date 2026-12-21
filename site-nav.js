/* ============================================================
   site-nav.js — شريط تنقل موحّد لصفحات التجارب والدروس والاختبارات
   ------------------------------------------------------------
   الهدف: أي طالب يفتح صفحة تجربة أو درس أو اختبار من لينك (واتساب أو تليجرام)
   يلاقي طريقه للرئيسية وللقسم، وكمان للعنصر اللي قبله واللي بعده.

   الترتيب بيتقرأ من ملفات البيانات نفسها (مصدر واحد للحقيقة):
     experiments-data.js  /  lessons-data.js  /  science-tests-data.js
   ولو أي ملف منهم مش متاح، الشريط بيفضل شغال بلينكات الرئيسية والقسم بس.

   الشريط ثابت تحت الشاشة (مش فوق) عن قصد، عشان ميتعارضش مع هيدر الصفحة
   أو أي شريط ثابت جوه الصفحات نفسها.
   ============================================================ */
(function () {
  'use strict';

  if (window.__siteNavReady) return;
  window.__siteNavReady = true;

  var file = (location.pathname.split('/').pop() || '').toLowerCase();
  if (!file) return;

  var SECTIONS = {
    exp:    { label: 'تجارب',    icon: '🧪', href: 'experiments.html', dataFile: 'experiments-data.js', globalName: 'experimentsData' },
    lesson: { label: 'دروس',     icon: '📚', href: 'lessons.html',     dataFile: 'lessons-data.js',     globalName: 'lessonsData' },
    test:   { label: 'اختبارات', icon: '📝', href: 'quizzes.html',     dataFile: 'science-tests-data.js', globalName: 'scienceTestsData' }
  };

  function kindOf(name) {
    if (/^exp\d+-/.test(name)) return 'exp';
    if (/^lesson-/.test(name)) return 'lesson';
    if (/^science-test-/.test(name)) return 'test';
    if (name === 'quiz.html') return 'test';
    return null;
  }

  var kind = kindOf(file);
  if (!kind) return; // الصفحات اللي فيها الهيدر بالفعل مش محتاجة الشريط

  var section = SECTIONS[kind];

  /* ---------- أدوات صغيرة ---------- */
  function arNum(n) {
    try { return Number(n).toLocaleString('ar-EG'); } catch (e) { return String(n); }
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { resolve(false); };
      document.head.appendChild(s);
    });
  }

  /* بيقرأ متغير معرّف بـ const في سكربت تاني (مش على window) */
  function readGlobal(name) {
    try {
      return new Function('return typeof ' + name + ' !== "undefined" ? ' + name + ' : null;')();
    } catch (e) {
      return null;
    }
  }

  function hrefForExp(item) {
    return item && item.file ? item.file : 'experiments.html#exp-' + item.order;
  }

  /* ---------- التنسيقات ---------- */
  var css = [
    '#site-nav-bar{position:fixed;inset-inline:0;bottom:0;z-index:99999;display:flex;align-items:center;gap:6px;',
    'padding:6px 10px calc(6px + env(safe-area-inset-bottom,0px));background:#14232B;',
    'border-top:1px solid rgba(255,255,255,.14);box-shadow:0 -8px 22px rgba(0,0,0,.20);',
    'font-family:Tajawal,"Segoe UI",Tahoma,Arial,sans-serif;direction:rtl;box-sizing:border-box}',
    '#site-nav-bar *{box-sizing:border-box}',
    '#site-nav-bar a,#site-nav-bar .snb-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;',
    'min-height:40px;padding:0 10px;border-radius:10px;font-size:13px;font-weight:700;line-height:1;',
    'text-decoration:none;white-space:nowrap;border:1px solid transparent;transition:background .15s ease,opacity .15s ease}',
    '#site-nav-bar a{color:#F3F7F5;background:rgba(255,255,255,.08)}',
    '#site-nav-bar a:hover,#site-nav-bar a:focus-visible{background:rgba(255,255,255,.18);outline:none}',
    '#site-nav-bar .snb-home{background:rgba(255,255,255,.14)}',
    '#site-nav-bar .snb-spacer{flex:1 1 auto;min-width:2px}',
    '#site-nav-bar .snb-pos{font-size:12px;font-weight:700;color:#9FB4AE;padding:0 2px;white-space:nowrap}',
    '#site-nav-bar .snb-prev,#site-nav-bar .snb-next{flex:0 0 auto;background:rgba(255,255,255,.10)}',
    '#site-nav-bar .snb-prev .snb-arrow,#site-nav-bar .snb-next .snb-arrow{font-size:15px;font-weight:800;line-height:1}',
    '#site-nav-bar .snb-disabled{opacity:.32;pointer-events:none;background:transparent;border-color:rgba(255,255,255,.14)}',
    '#site-nav-bar .snb-label{display:inline}',
    '@media (max-width:420px){#site-nav-bar .snb-arrow{display:none}#site-nav-bar a,#site-nav-bar .snb-btn{padding:0 8px}}',
    '@media (max-width:344px){#site-nav-bar .snb-label{display:none}#site-nav-bar .snb-pos{display:none}}',
    'body{padding-bottom:calc(56px + env(safe-area-inset-bottom,0px)) !important}',
    '.to-top{bottom:calc(64px + env(safe-area-inset-bottom,0px)) !important}'
  ].join('');

  var style = document.createElement('style');
  style.id = 'site-nav-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  /* ---------- بناء الشريط ---------- */
  var bar = document.createElement('nav');
  bar.id = 'site-nav-bar';
  bar.setAttribute('aria-label', 'تنقل سريع');
  bar.innerHTML =
    '<a class="snb-home" href="index.html"><span aria-hidden="true">🏠</span><span class="snb-label">رئيسية</span></a>' +
    '<a class="snb-section" href="' + section.href + '"><span aria-hidden="true">' + section.icon + '</span>' +
      '<span class="snb-label">' + section.label + '</span></a>' +
    '<span class="snb-spacer"></span>' +
    '<span class="snb-pos" aria-live="polite"></span>' +
    '<a class="snb-btn snb-prev snb-disabled" href="#"><span class="snb-arrow" aria-hidden="true">›</span>' +
      '<span class="snb-label">السابق</span></a>' +
    '<a class="snb-btn snb-next snb-disabled" href="#"><span class="snb-label">التالي</span>' +
      '<span class="snb-arrow" aria-hidden="true">‹</span></a>';

  function mount() {
    if (document.getElementById('site-nav-bar')) return;
    (document.body || document.documentElement).appendChild(bar);
  }
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);

  var prevEl = bar.querySelector('.snb-prev');
  var nextEl = bar.querySelector('.snb-next');
  var posEl = bar.querySelector('.snb-pos');

  function setStep(el, item, href, title, dirLabel) {
    if (!item || !href) {
      el.classList.add('snb-disabled');
      el.setAttribute('href', '#');
      el.setAttribute('aria-disabled', 'true');
      el.removeAttribute('title');
      return;
    }
    el.classList.remove('snb-disabled');
    el.removeAttribute('aria-disabled');
    el.setAttribute('href', href);
    el.setAttribute('title', dirLabel + ': ' + title);
    el.setAttribute('aria-label', dirLabel + ': ' + title);
  }

  /* ---------- قراءة الترتيب من ملف البيانات ---------- */
  loadScript(section.dataFile).then(function () {
    var list = readGlobal(section.globalName);
    if (!Array.isArray(list) || !list.length) return;

    var items = [];
    var current = -1;

    if (kind === 'exp') {
      items = list.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      items.forEach(function (it, i) {
        if (it && it.file && String(it.file).toLowerCase() === file) current = i;
      });
    } else if (kind === 'lesson') {
      /* ترتيب الدروس: الوحدة الأول ثم ترتيب الدرس جواها (order بيبدأ من 1 في كل وحدة) */
      items = list.filter(function (l) { return l && l.status === 'published'; })
                  .sort(function (a, b) {
                    var ua = a.unit || 1, ub = b.unit || 1;
                    if (ua !== ub) return ua - ub;
                    return (a.order || 0) - (b.order || 0);
                  });
      items.forEach(function (it, i) {
        if (it && it.href && String(it.href).toLowerCase() === file) current = i;
      });
    } else {
      items = list.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      items.forEach(function (it, i) {
        if (it && it.href && String(it.href).toLowerCase() === file) current = i;
      });
    }

    if (current < 0) return;

    var prev = items[current - 1];
    var next = items[current + 1];

    setStep(prevEl, prev, prev ? (kind === 'exp' ? hrefForExp(prev) : prev.href) : null,
      prev ? prev.title : '', 'السابق');
    setStep(nextEl, next, next ? (kind === 'exp' ? hrefForExp(next) : next.href) : null,
      next ? next.title : '', 'التالي');

    if (posEl) {
      var pos = arNum(current + 1) + '/' + arNum(items.length);
      posEl.textContent = pos;
      posEl.setAttribute('title', 'الترتيب: ' + pos);
    }
  });
})();
