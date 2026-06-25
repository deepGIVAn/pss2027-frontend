import CookieConsent from "./CookieConsent";
import Footer from "./Footer";
import Header from "./Header";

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
      <main className="min-h-dvh">{children}</main>
      {footer && <Footer />}
      <CookieConsent />
    </div>
  );
}
