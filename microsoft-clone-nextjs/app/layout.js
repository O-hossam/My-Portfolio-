export const metadata = {
  title: "Microsoft (AR-EG) — Clone",
  description: "واجهة تجريبية باستخدام Next.js + HTML + CSS",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
