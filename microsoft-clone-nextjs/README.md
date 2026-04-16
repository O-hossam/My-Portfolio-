# Microsoft Homepage Clone (Arabic, RTL) — Next.js (App Router)

نسخة مبدئية تشبه صفحة Microsoft الأساسية، باستخدام HTML + CSS وتقسيم كل سيكشن إلى كومبوننت منفصلة.

## التشغيل محليًا
```bash
npm install
npm run dev
# افتح http://localhost:3000
```

## البنية
- `app/page.js`: الصفحة الرئيسية التي تستدعي الكومبوننتس.
- `app/globals.css`: ملف CSS العام (نظيف + RTL).
- `app/components/*`: كل سيكشن في كومبوننت منفصل (Header, Hero, Products, Services, Footer).
- `public/*`: صور وشعارات placeholder.

> يمكنك تعديل النصوص والصور لتقترب أكثر من النسخة الرسمية.
