# RINGWERK – موقع تجريبي لنادي ملاكمة (خيالي) في كولونيا

> **Beispielprojekt – fiktiver Boxclub. Alle Angaben sind Platzhalter.**
> هذا الموقع مثال فقط. النادي غير حقيقي، وكل الأسعار والمواعيد والعناوين "Beispiel".

مبني بـ **Astro** (موقع ثابت). لغة الموقع ألمانية. الصفحات: Start، Probetraining، Trainingsplan، Preise، Trainer، Das Gym، Kontakt، Impressum، Datenschutz، وصفحة 404.

---

## 1) تشغيل الموقع على جهازك

افتح PowerShell واكتب:

```powershell
cd C:\dev\ringwerk
npm run dev
```

ثم افتح المتصفح على: http://localhost:4321
لإيقافه: اضغط `Ctrl + C` في نفس النافذة.

## 2) بناء النسخة النهائية (للنشر)

```powershell
npm run build
```

النتيجة في مجلد `dist/` (ملفات HTML وصور جاهزة). لمعاينتها: `npm run preview` ثم افتح http://localhost:4321

## 3) أين أغيّر المحتوى؟

| ماذا تريد أن تغيّر | الملف |
|---|---|
| الاسم، العنوان، الهاتف، الإيميل، المواعيد، الأسعار | `src/data/site.ts` |
| نصوص كل صفحة | `src/pages/*.astro` |
| الألوان والخطوط | `src/styles/global.css` (أعلى الملف `:root`) |
| الصور | `src/assets/images/` (ومصدرها في `src/assets/CREDITS.md`) |
| الحركة (ظهور الأقسام، الحبال، عدّاد الجرس) | `src/scripts/motion.ts` |

بعد أي تعديل، الصفحة تتحدّث تلقائياً أثناء `npm run dev`.

## 4) النشر على الإنترنت (اختياري)

الأسهل: **Vercel** أو **Netlify** (مجانيان للمواقع الصغيرة).
1. ارفع مجلد المشروع إلى حساب GitHub (بدون `node_modules` و `dist`).
2. في Vercel اختر "Import Project" واختر المستودع. Vercel يتعرّف على Astro تلقائياً.
3. بعد النشر غيّر `site` في `astro.config.mjs` وسطر `Sitemap` في `public/robots.txt` إلى الرابط الحقيقي.

> ⚠️ **قبل أي نشر عام:** الصور الثمانية مصدرها ورخصتها غير موثّقين (انظر `src/assets/CREDITS.md`). استبدلها بصور مرخّصة أو تأكّد من حقوقها أولاً.

## 5) لو صار النادي حقيقياً

- احذف `noindex` من `src/layouts/Base.astro` حتى يظهر الموقع في Google.
- احذف شارة "Beispielprojekt" (`disclaimer` في `src/data/site.ts`) ومن Base.
- اكتب Impressum و Datenschutz حقيقيين (يُفضّل بمساعدة محامٍ أو مولّد موثوق).
- اربط النموذج في `src/pages/probetraining.astro` بخدمة إرسال حقيقية (حالياً لا يُرسل شيئاً: "Demo – es wurde nichts gesendet").

## 6) ملاحظة تقنية مهمة (Windows)

نظام Windows عندك (Application Control) يمنع ملف مُترجم Astro الأصلي. لذلك ثبّتنا نسخة **WASM** الرسمية:

```powershell
npm install @astrojs/compiler-binding-wasm32-wasi@0.6.0 --force
```

لو حذفت `node_modules` وأعدت التثبيت وظهر خطأ "Cannot find native binding"، نفّذ الأمر أعلاه. التحذير `ExperimentalWarning: WASI` أثناء البناء طبيعي ولا يضر.

## 7) نتائج الفحص الأخيرة (11.12.2026)

- بناء ناجح: 10 صفحات، بدون أخطاء.
- جوال 390px: لا يوجد تمرير أفقي، H1 واحد في كل صفحة، CLS = 0.
- LCP محلي (جوال): 0.4 إلى 0.6 ثانية. حجم الصفحة الرئيسية حوالي 55KB. ملفات JavaScript منفصلة: 0KB (السكربتات صغيرة ومضمّنة).
- لا طلبات لأي موقع خارجي (الخطوط محلية، لا خرائط Google).
- تباين الألوان: لا مشاكل حسب WCAG AA.
- الحركة تتوقف تماماً عند تفعيل "تقليل الحركة" في النظام.
- **PageSpeed (جوال): غير متوفر** لأنه يحتاج رابطاً منشوراً على الإنترنت.
- لقطات الشاشة في مجلد `screenshots/`.
