import type { Metadata, Viewport } from "next";
import { Inter, Unbounded } from "next/font/google";
import "./globals.css";
import PWARegister from "../components/common/PWARegister";
import PWAInstallPrompt from "../components/common/PWAInstallPrompt";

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
  maximumScale: 1,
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
      className={`${inter.variable} ${unbounded.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="dns-prefetch" href="https://player.vimeo.com" />
        <link rel="dns-prefetch" href="https://i.vimeocdn.com" />
        <link rel="dns-prefetch" href="https://f.vimeocdn.com" />
      </head>
      <body className="min-h-screen">
        {/* Global CSS Loader to prevent Flash of Unstyled Content (FOUC) on older systems like iOS 12 */}
        <div id="global-loader" style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "#0A0B11",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 99999,
          transition: "opacity 0.4s ease, visibility 0.4s ease",
          opacity: 1,
          visibility: "visible",
        }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
            {/* Spinning loader */}
            <div style={{
              width: "48px",
              height: "48px",
              border: "3.5px solid rgba(0, 124, 186, 0.1)",
              borderTop: "3.5px solid #007CBA",
              borderRadius: "50%",
              animation: "global-spin 1.5s linear infinite",
            }} />
            <div style={{
              fontFamily: "var(--font-unbounded), sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              color: "#FFFFFF",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}>
              PSS 2027
            </div>
          </div>
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes global-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}} />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            setTimeout(function() {
              var loader = document.getElementById('global-loader');
              if (loader) {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
                setTimeout(function() {
                  if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                  }
                }, 400);
              }
            }, 2500);
          })();
        `}} />

        {children}
        <PWARegister />
        <PWAInstallPrompt />
      </body>
    </html>
  );
}

