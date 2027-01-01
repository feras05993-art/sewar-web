# مصدر الواجهة (مستعاد)
ضاع مصدر TypeScript الأصلي مع تغيير بيئة العمل (1/1/2027). `app.js` هو الحزمة المبنية بعد تنسيقها، وصارت هي المصدر اللي نعدل عليه.
البناء: `npx esbuild app.js --minify --format=esm` ← نسخه إلى build/assets/index-<hash>.js ← تحديث index.html و sw.js (اسم الملف ومراجعة index.html) ← `python3 pack.py build`.
