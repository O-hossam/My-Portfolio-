import './globals.css';

export const metadata = {
  title: 'Omar Hossam — Full-Stack Web Developer',
  description:
    'Full-Stack Web Developer specializing in WordPress, Shopify, and modern web technologies. Building fast, scalable, and conversion-focused websites.',
  keywords:
    'Omar Hossam, Full Stack Developer, WordPress Developer, Shopify, Web Developer, React, Next.js, Front-end, Back-end',
  authors: [{ name: 'Omar Hossam' }],
  openGraph: {
    title: 'Omar Hossam — Full-Stack Web Developer',
    description:
      'Building fast, scalable and conversion-focused websites using WordPress, Shopify and modern web technologies.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
