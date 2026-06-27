import type { Metadata, Viewport } from "next";
import { Inter, Unbounded } from "next/font/google";
import "./globals.css";
import PWARegister from "../components/common/PWARegister";
import DeferredClientWidgets from "../components/common/DeferredClientWidgets";
import PWAInstallTracker from "../components/common/PWAInstallTracker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PSS 2027 - Professional Speakers Summit",
  description: "PSS 2027 - Professional Speakers Summit",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PSS 2027",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0B11",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${unbounded.variable} min-h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var ua = window.navigator.userAgent;
                var isIOS = /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && window.navigator.maxTouchPoints > 1);
                if (isIOS) {
                  document.documentElement.classList.add('is-ios');
                }
              })();
            `
          }}
        />
      </head>
      <body className="min-h-dvh">
        {children}
        <PWARegister />
        <DeferredClientWidgets />
        <PWAInstallTracker />
      </body>
    </html>
  );
}
