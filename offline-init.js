/* ============================================================
   offline-init.js - تسجيل الـservice worker وتحميل الموقع للعمل أوفلاين
   ------------------------------------------------------------
   • بيسجّل sw.js أول ما أي صفحة تفتح.
   • بعد ما الصفحة تخلص تحميل، بيطلب من الـservice worker يكمّل
     تحميل باقي صفحات الموقع في الخلفية (مرة كل ربع ساعة بالكتير).
   • أي خطأ هنا مش بيوقف الصفحة: الموقع بيفضل شغال عادي.
   ============================================================ */
(function () {
  'use strict';

  try {
    if (!('serviceWorker' in navigator)) return;

    var isSecure = location.protocol === 'https:' ||
                   location.hostname === 'localhost' ||
                   location.hostname === '127.0.0.1';
    if (!isSecure) return;

    var STAMP_KEY = 'wael-lab-warm-at';
    var WARM_EVERY = 15 * 60 * 1000; /* ربع ساعة */

    navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {
      /* لو التسجيل فشل (مثلاً المتصفح قديم) الصفحة بتكمل عادي */
    });

    function askWarm() {
      try {
        if (!navigator.onLine) return;
        var conn = navigator.connection || {};
        if (conn.saveData) return; /* المستخدم مفعّل توفير البيانات */

        /* على الشبكة البطيئة نحمّل الصفحات بس، والصور تتحمّل وقت فتح الصفحة */
        var type = conn.effectiveType || '';
        var slow = type === 'slow-2g' || type === '2g' || type === '3g';

        var last = 0;
        try { last = parseInt(localStorage.getItem(STAMP_KEY) || '0', 10) || 0; } catch (e) {}
        if (Date.now() - last < WARM_EVERY) return;

        navigator.serviceWorker.ready.then(function (reg) {
          var target = navigator.serviceWorker.controller || reg.active;
          if (!target) return;
          target.postMessage({ type: 'WARM', images: !slow });
          try { localStorage.setItem(STAMP_KEY, String(Date.now())); } catch (e) {}
        }).catch(function () {});
      } catch (e) {}
    }

    function schedule() {
      /* نستنى تحميل الصفحة + ٤ ثواني، عشان منزاحمش الطالب وهو بيفتح الصفحة */
      setTimeout(askWarm, 4000);
    }

    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule);
  } catch (e) {
    /* مفيش حاجة */
  }
})();
