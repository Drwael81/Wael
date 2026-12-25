# إزاي تضيف مادة أو امتحانات جديدة من غير ما تلمس الكود

1) حط ملف بيانات المادة الجديدة جنب `exams-science-2prep.js`، بنفس الشكل:

```js
window.EXAM_SETS = window.EXAM_SETS || {};
window.EXAM_SETS["science-1prep"] = {
  id: "science-1prep",
  title: "Science - First Preparatory",
  titleAr: "العلوم - أولى إعدادي",
  icon: "🔬",
  counts: { exams: 12, items: 300, figures: 5 },
  figures: { "figure_name": { w: 200, h: 120, svg: "<svg ...>...</svg>" } },
  exams: [
    { no: 1, gov: "Cairo Governorate", sub: "Heliopolis Ed. Administration",
      qs: [ { n: 1, secs: [ { l: "A", t: "Choose the correct answer:", items: [
        { num: "(1)", x: "Question text ...", a: "Answer text ...",
          /* اختياري: لو السؤال اختيار من متعدد */
          opts: [{k:"a",t:"..."},{k:"b",t:"..."},{k:"c",t:"..."},{k:"d",t:"..."}],
          ans: "b", stem: "نص السؤال بدون الاختيارات",
          /* اختياري: شكل */ fig: "figure_name",
          /* اختياري: إجابة من عندنا مش من المفتاح */ mine: true }
      ] } ] } ]
    }
  ]
};
```

2) ضيف سطر واحد في `exams-index.js`:

```js
{ id: "science-1prep", title: "Science - 1st Prep", titleAr: "العلوم - أولى إعدادي",
  icon: "🔬", file: "exams/exams-science-1prep.js" }
```

خلاص. الصفحة بتقرأ الـmanifest وتحمّل المواد لوحدها، وبتظهر شرايط اختيار المادة
أول ما يبقى فيه أكتر من مادة.

ملاحظات:
- أي `id` جوه الـSVG لازم يكون مميز لكل شكل (مثال: `fx_<اسم الشكل>__glyph0-1`)
  عشان الأشكال متتداخلش مع بعض في نفس الصفحة.
- لو فيه نص خارج حدود الـviewBox (زي أرقام محور الرسم) سيبه زي ما هو، الصفحة
  بتعرضه بـ`overflow:visible`.
- الأسئلة اللي فيها `opts` + `ans` بتتصحح لوحدها من المفتاح؛ الباقي الطالب
  بيقيّم نفسه («عرفتها / مش عارفها») بعد ما يفتح الإجابة.
