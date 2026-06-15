"use client";

import Footer from "./Footer";
import Header from "./Header";
import CookieConsent from "./CookieConsent";

interface WebLayoutProps {
  children: React.ReactNode;
  footer?: boolean;
  animate?: boolean;
  header?: boolean;
}

export default function WebLayout({
  children,
  footer = true,
  header = true,
}: WebLayoutProps) {
  return (
    <div className="bg-background w-full overflow-x-hidden">
      {header && <Header />}
      <main className="min-h-screen">{children}</main>
      {footer && <Footer />}
      <CookieConsent />
    </div>
  );
}
