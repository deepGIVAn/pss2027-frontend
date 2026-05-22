import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PSS 2027 - Professional Speakers Summit",
  description: "PSS 2027 - Professional Speakers Summit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var isHome = window.location.pathname === '/';
                var isPreview = window.location.search.indexOf('preview=true') !== -1;
                var hasSeen = sessionStorage.getItem('pss2027_curtain_seen');
                if (isHome && (!hasSeen || isPreview)) {
                  document.documentElement.classList.add('curtain-locked');
                  var style = document.createElement('style');
                  style.id = 'curtain-shield';
                  style.innerHTML = 'body { background-color: #0A0B11 !important; visibility: hidden !important; }';
                  document.head.appendChild(style);
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
