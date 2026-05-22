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
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html.curtain-pending #curtain-ssr-cover { display: flex !important; }
              html.curtain-pending body > *:not(#curtain-ssr-cover) {
                visibility: hidden !important;
                pointer-events: none !important;
              }
              html.curtain-pending,
              html.curtain-pending body {
                background-color: #0a0b11 !important;
              }
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var isHome = window.location.pathname === '/';
                  var isPreview = window.location.search.indexOf('preview=true') !== -1;
                  var hasSeen = sessionStorage.getItem('pss2027_curtain_seen');
                  if (isHome && (!hasSeen || isPreview)) {
                    document.documentElement.classList.add('curtain-locked', 'curtain-pending');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div
          id="curtain-ssr-cover"
          className="fixed inset-0 z-[99999] hidden items-center justify-center bg-[#0A0B11]"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt=""
            width={280}
            height={93}
            className="h-auto w-48 opacity-0 sm:w-60 md:w-72"
          />
        </div>
        {children}
      </body>
    </html>
  );
}
