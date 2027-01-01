/* ============================================================
   sw.js - تشغيل موقع "مختبر العلوم الممتع" بدون إنترنت
   ------------------------------------------------------------
   إزاي بيشتغل:
   1) أول زيارة: بنحفظ الصفحات الأساسية، وبعد ما الصفحة تخلص تحميل
      بنكمّل باقي الصفحات والصور في الخلفية (بهدوء، من غير ما يزعّج المستخدم).
   2) التنقل بين الصفحات: بنجيب آخر نسخة من النت، ولو النت قطع
      بنعرض النسخة المحفوظة على الجهاز.
   3) ملفات التنسيق والسكربتات والصور والأصوات: بنعرض المحفوظ فوراً
      وبنحدّثه في الخلفية، فالنسخة بتفضل طازجة.
   4) أي حاجة خارج الموقع (يوتيوب، لينكس فيديو المستخدم) مش بنلمسها خالص.
   ============================================================ */

var CACHE = 'wael-lab-cache-v10';
var CACHE_PREFIX = 'wael-lab-cache-';
var NAV_TIMEOUT = 5000;          // لو النت بطيء أكتر من كده، نعرض المحفوظ
var WARM_CONCURRENCY = 3;

var CORE = [
  "./",
  "index.html",
  "offline.html",
  "manifest.json",
  "icon-192.png",
  "icon-512.png",
  "style.css",
  "assets/css/experiments.css",
  "assets/css/site-nav.css",
  "assets/css/year-term.css",
  "site-nav.js",
  "assets/js/site-nav.js",
  "site-enhance.js",
  "offline-init.js"
];

var WARM = [
  "Science-Craft logo.jpeg",
  "brownian-mario-minecraft.html",
  "crazy-lab-minecraft.html",
  "exp23-balloon.html",
  "exp24-precipitate.html",
  "exp25-colour-change.html",
  "exp26-gas-evolution.html",
  "exp27-light-heat.html",
  "exp28-ammonia-indicator.html",
  "exp29-limewater-milky.html",
  "exp30-sugar-burning.html",
  "exp31-soap-making.html",
  "exp32-daily-life.html",
  "exp33-physical-vs.html",
  "exp34-equations.html",
  "exp35-conservation-mass.html",
  "exp36-glucose-benedict.html",
  "exp37-starch-iodine.html",
  "exp38-fats-sudan.html",
  "exp39-proteins-biuret.html",
  "exp40-van-helmont.html",
  "exp41-photorealistic.html",
  "exp42-ball-stick.html",
  "exp43-chlorophyll-light.html",
  "exp44-gas-tests.html",
  "exp45-gas-exchange.html",
  "exp46-mouse-plant.html",
  "exp47-leaves-flasks.html",
  "exp48-photosynthesis-respiration.html",
  "exp49-methylene-blue.html",
  "exp50-sodium-acetate.html",
  "exp51-photosynthesis-sim.html",
  "experiments-data.js",
  "experiments.html",
  "icon-192.png",
  "icon-512.png",
  "index.html",
  "kitchen-lab-pressure-cooker.html",
  "lesson-changes-in-states-of-matter-2.html",
  "lesson-changes-in-states-of-matter.html",
  "lesson-chemical-equations.html",
  "lesson-chemical-reactions.html",
  "lesson-chemistry-foundations.html",
  "lesson-convection-and-radiation.html",
  "lesson-internal-energy-and-temperature.html",
  "lesson-methods-of-heat-transfer.html",
  "lesson-nutritional-chemistry.html",
  "lesson-particle-model-of-matter.html",
  "lesson-photosynthesis-part2.html",
  "lesson-photosynthesis.html",
  "lesson-properties-before-after-reaction.html",
  "lesson-states-of-matter.html",
  "lessons-data.js",
  "lessons.html",
  "manifest.json",
  "mario-boiling-mountain.html",
  "mystery-1-missing-ice.html",
  "mystery-2-missing-state.html",
  "mystery-data.js",
  "mystery-lab.html",
  "plasma-ac-game.html",
  "quiz.html",
  "quizzes-data.js",
  "quizzes.html",
  "science-craft-data.js",
  "science-craft-race.html",
  "science-craft.html",
  "science-test-100.html",
  "science-test-lesson2-100.html",
  "science-test-lesson3-100.html",
  "science-test-lesson4-100.html",
  "science-tests-data.js",
  "site-config.js",
  "site-enhance.js",
  "site-nav.js",
  "study-materials.html",
  "style.css",
  "videos-data.js",
  "videos.html",
  "assets/css/experiments.css",
  "assets/js/science-craft-scores.js",
  "assets/js/experiments/00-category-counters.js",
  "assets/js/experiments/01-exp01-compressibility.js",
  "assets/js/experiments/02-shared-toggles.js",
  "assets/js/experiments/03-exp05-gas-race.js",
  "assets/js/experiments/04-exp06-compression-pump.js",
  "assets/js/experiments/05-exp07-altitude-boiling.js",
  "assets/js/experiments/06-exp08-particle-lab.js",
  "assets/js/experiments/07-exp09-evaporation.js",
  "assets/js/experiments/08-exp10-sublimation.js",
  "assets/js/experiments/09-exp11-concentration.js",
  "assets/js/experiments/10-exp12-illusion.js",
  "assets/js/experiments/11-exp14-states-simulator.js",
  "assets/js/experiments/12-exp15-specific-heat.js",
  "assets/js/experiments/13-exp16-pressure-cooker.js",
  "assets/js/experiments/14-exp03-tea-diffusion.js",
  "assets/js/experiments/15-exp04-mass-diffusion.js",
  "assets/js/experiments/16-exp17-equilibrium.js",
  "assets/js/experiments/17-exp18-conduction.js",
  "assets/js/experiments/18-exp20-convection-loop.js",
  "assets/js/experiments/19-exp20-candle-tubes.js",
  "assets/js/experiments/20-exp21-radiation.js",
  "assets/sounds/error.mp3",
  "assets/sounds/flame.mp3",
  "assets/sounds/lab-click.mp3",
  "assets/sounds/reset.mp3",
  "assets/sounds/success.mp3",
  "images/lesson-changes-in-states-of-matter/Mountain_Boiling_Point_Horizontal.png",
  "images/lesson-changes-in-states-of-matter/Pressure_vs_Regular_Pot_Horizontal.png",
  "images/lesson-changes-in-states-of-matter/Solid_Liquid_Gas_Horizontal.png",
  "images/lesson-changes-in-states-of-matter-2/01_Condensation_Dew_Fog_Clouds_Horizontal.png",
  "images/lesson-changes-in-states-of-matter-2/02_Frost_Deposition_Horizontal.png",
  "images/lesson-changes-in-states-of-matter-2/03_Dry_Ice_and_Iodine_Sublimation_Horizontal.png",
  "images/lesson-changes-in-states-of-matter-2/04_Water_Cycle_in_Nature_Horizontal.png",
  "images/lesson-changes-in-states-of-matter-2/05_Instant_Coffee_Manufacturing_Horizontal.png",
  "images/lesson-chemical-reactions/01_Melting_Ice.png",
  "images/lesson-chemical-reactions/02_Wood_Combustion.png",
  "images/lesson-chemical-reactions/03_Baking_Soda_Vinegar_Balloon.png",
  "images/lesson-chemical-reactions/04_Milk_to_Yoghurt.png",
  "images/lesson-chemical-reactions/05_Burning_Bread.png",
  "images/lesson-chemical-reactions/06_Iron_Rusting.png",
  "images/lesson-chemical-reactions/07_Universal_Indicator_Ammonia.png",
  "images/lesson-chemical-reactions/08_Limewater_Milky_CO2.png",
  "images/lesson-chemical-reactions/09_Wax_Combustion_vs_Melting.png",
  "images/lesson-chemical-reactions/10_Sugar_Dissolution.png",
  "images/lesson-chemical-reactions/11_Formation_Precipitate_AgCl.png",
  "images/lesson-chemical-reactions/12_Colour_Change_Zn_CuSO4.png",
  "images/lesson-chemical-reactions/13_Evolution_Gas_H2_Bubbles.png",
  "images/lesson-chemical-reactions/14_Emission_Light_Heat_Mg_Burning.png",
  "images/lesson-chemical-reactions/15_Bottle_Water_Freezer_Break.png",
  "images/lesson-chemical-reactions/16_Orange_Rotting_Mould.png",
  "images/lesson-convection-and-radiation/01_Convection_Potassium_Permanganate_Horizontal.png",
  "images/lesson-convection-and-radiation/02_Convection_Freezer_vs_Heater_Horizontal.png",
  "images/lesson-convection-and-radiation/03_Sea_Breeze_Phenomenon_Horizontal.png",
  "images/lesson-convection-and-radiation/04_Eagle_Convection_Currents_Horizontal.png",
  "images/lesson-convection-and-radiation/05_Firefighter_Shiny_Silver_Horizontal.png",
  "images/lesson-convection-and-radiation/06_Solar_Heater_Black_Tubes_Horizontal.png",
  "images/lesson-convection-and-radiation/07_Radiation_Hands_Lamp_Horizontal.png",
  "images/lesson-convection-and-radiation/08_Electric_Oven_Methods_Horizontal.png",
  "images/lesson-convection-and-radiation/09_Thermography_Snake_Infrared_Horizontal.png",
  "images/lesson-internal-energy-and-temperature/06_System_Concept_Horizontal.png",
  "images/lesson-internal-energy-and-temperature/07_Types_of_Systems_Horizontal.png",
  "images/lesson-internal-energy-and-temperature/08_Kinetic_Energy_Hot_Cold_Horizontal.png",
  "images/lesson-internal-energy-and-temperature/09_Temperature_Change_Experiment_Horizontal.png",
  "images/lesson-internal-energy-and-temperature/10_Radiator_Application_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/11_Boiling_100C_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/12_Conduction_Spoon_Tea_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/13_Metal_Rod_Pins_Experiment_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/14_Direction_Heat_Flow_Particle_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/15_Metal_vs_Plastic_Spoon_Horizontal.png",
  "images/lesson-methods-of-heat-transfer/16_Applications_Thermal_Conductivity_Horizontal.png",
  "images/lesson-properties-before-after-reaction/01_Sugar_Burning_Sequence_White_Brown_Black_Realistic_Horizontal.png",
  "images/lesson-properties-before-after-reaction/02_Oil_To_Soap_Caustic_Soda_Realistic_Horizontal.png",
  "images/lesson-properties-before-after-reaction/03_Frying_Eggs_Chemical_Reaction_Realistic_Horizontal.png",
  "images/lesson-properties-before-after-reaction/04_Apple_Cutting_Browning_Oxidation_Realistic_Horizontal.png",
  "images/lesson-properties-before-after-reaction/05_Iron_Rusting_Moist_Air_Realistic_Horizontal.png",
  "images/lesson-properties-before-after-reaction/06_Lighting_Fireworks_Sparkler_Realistic_Horizontal.png",
  "images/lesson1-states-of-matter/mass-scale.jpg",
  "images/lesson1-states-of-matter/permanganate-diffusion.jpg",
  "images/lesson1-states-of-matter/states-classification.jpg",
  "images/lesson1-states-of-matter/tea-diffusion.jpg",
  "images/lesson1-states-of-matter/viscosity.jpg",
  "images/lesson2-particle-model/brownian-motion.jpg",
  "images/lesson2-particle-model/plasma-air-purifier.jpg",
  "images/lesson2-particle-model/plasma-ionization.jpg",
  "images/lesson2-particle-model/states-solid-liquid-gas.jpg",
  "images/videos/0W6uAvZUQmI.jpg",
  "images/videos/1NVqcu4897I.jpg",
  "images/videos/2WUphJf5_os.jpg",
  "images/videos/4v-ISNCCBjU.jpg",
  "images/videos/96RHCx9fkPo.jpg",
  "images/videos/9IkApe6ImOg.jpg",
  "images/videos/CwpAozElkhE.jpg",
  "images/videos/ETcfzUEQzX8.jpg",
  "images/videos/EftMP7aw6yM.jpg",
  "images/videos/GMuofCWwYvk.jpg",
  "images/videos/H62iFjFLMp4.jpg",
  "images/videos/H9YcmgdET7s.jpg",
  "images/videos/Ka5QcuZ_YPg.jpg",
  "images/videos/KkspDhQhL7k.jpg",
  "images/videos/MkBR3anDB-E.jpg",
  "images/videos/N11AEocOfM8.jpg",
  "images/videos/N9yCE1-H5gs.jpg",
  "images/videos/RVIJh4wx4s8.jpg",
  "images/videos/RiV9B0rLR1w.jpg",
  "images/videos/SsMU_alM-c8.jpg",
  "images/videos/THjJ7alcSMY.jpg",
  "images/videos/UJNDTZ63nAc.jpg",
  "images/videos/V3R2buReCgw.jpg",
  "images/videos/XMdx8Tx5mos.jpg",
  "images/videos/YHVo0hF2f9M.jpg",
  "images/videos/_PqLXlw7FOw.jpg",
  "images/videos/a30of4K981k.jpg",
  "images/videos/b7Wd2z3t3nI.jpg",
  "images/videos/dtuWmeHPT54.jpg",
  "images/videos/fct0Llr55Q0.jpg",
  "images/videos/fqCoYAA5h9Q.jpg",
  "images/videos/i0RTLlfQmLA.jpg",
  "images/videos/l-Ze5TO5xoI.jpg",
  "images/videos/lbsBJu4amXw.jpg",
  "images/videos/ljfXGVAB9lg.jpg",
  "images/videos/o2auhv2CDb8.jpg",
  "images/videos/p6vKxB4PmlY.jpg",
  "images/videos/tbWMZvBCDwI.jpg",
  "images/videos/zLie1LUGbdA.jpg"
];

/* ---------- أدوات مساعدة ---------- */

function timeout(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () { reject(new Error('timeout')); }, ms);
  });
}

function isCacheable(res) {
  return res && (res.ok || res.type === 'opaque');
}

function saveInCache(request, response) {
  if (!isCacheable(response)) return Promise.resolve();
  return caches.open(CACHE).then(function (cache) {
    return cache.put(request, response.clone());
  }).catch(function () { /* المساحة أو الرد مش قابل للتخزين - نتجاهل */ });
}

/* ---------- التنقل بين الصفحات: النت أولاً، والمحفوظ احتياطي ---------- */

function networkFirstNavigation(request) {
  return Promise.race([fetch(request), timeout(NAV_TIMEOUT)])
    .then(function (res) {
      if (isCacheable(res)) saveInCache(request, res);
      return res;
    })
    .catch(function () {
      return caches.open(CACHE).then(function (cache) {
        return cache.match(request, { ignoreSearch: true });
      }).then(function (hit) {
        if (hit) return hit;
        return caches.match('offline.html', { ignoreSearch: true }).then(function (page) {
          return page || new Response('<h1>لا يوجد اتصال</h1>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' }
          });
        });
      });
    });
}

/* ---------- الأصول: المحفوظ أولاً مع تحديث في الخلفية ---------- */

function staleWhileRevalidate(request) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(request, { ignoreSearch: false }).then(function (hit) {
      var network = fetch(request).then(function (res) {
        if (isCacheable(res)) cache.put(request, res.clone()).catch(function () {});
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    });
  });
}

/* ---------- التحميل المسبق الهادئ لباقي الموقع ---------- */

var warmRunning = false;

function warmOne(url) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(url).then(function (hit) {
      if (hit) return null;
      return fetch(url, { credentials: 'same-origin' }).then(function (res) {
        if (isCacheable(res)) return cache.put(url, res.clone());
      });
    });
  }).catch(function () { return null; });
}

var IMAGE_RE = /\.(png|jpe?g|webp|gif|svg|ico)$/i;

function warmAll(includeImages) {
  if (warmRunning) return Promise.resolve();
  warmRunning = true;
  var queue = WARM.filter(function (url) {
    return includeImages !== false || !IMAGE_RE.test(url);
  });
  function worker() {
    if (!queue.length) return Promise.resolve();
    var url = queue.shift();
    return warmOne(url).then(worker);
  }
  var workers = [];
  for (var i = 0; i < WARM_CONCURRENCY; i++) workers.push(worker());
  return Promise.all(workers).then(function () { warmRunning = false; },
                                   function () { warmRunning = false; });
}

/* ---------- دورة الحياة ---------- */

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return fetch(new Request(url, { cache: 'reload' }))
          .then(function (res) { if (isCacheable(res)) return cache.put(url, res); })
          .catch(function () { /* لو ملف مش موجود، منكسرش التثبيت */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  var data = event.data || {};
  if (data.type === 'WARM') {
    event.waitUntil(warmAll(data.images));
  }
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ---------- اعتراض الطلبات ---------- */

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  if (request.headers.get('range')) return;   // ملفات صوت بتُطلب بأجزاء - سيبها للمتصفح

  var url;
  try { url = new URL(request.url); } catch (e) { return; }

  var sameOrigin = url.origin === self.location.origin;
  var isFont = /(^|\.)fonts\.googleapis\.com$/.test(url.hostname) ||
               /(^|\.)fonts\.gstatic\.com$/.test(url.hostname);

  if (!sameOrigin && !isFont) return;         // يوتيوب وأي حاجة خارجية: ممنوعة علينا

  if (!sameOrigin) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});
