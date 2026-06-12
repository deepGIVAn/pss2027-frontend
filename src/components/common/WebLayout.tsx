'use client';

import { useState, useEffect } from "react";
import Footer from "./Footer";
import Header from "./Header";
// import LenisProvider from "./LenisProvider";
import CookieConsent from "./CookieConsent";

interface WebLayoutProps {
	children: React.ReactNode;
	footer?: boolean;
	user?: unknown;
	animate?: boolean;
	header?: boolean;
	profile?: unknown;
	setProfile?: (profile: unknown) => void;
}

export default function WebLayout({
	children,
	footer = true,
	animate = true,
	header = true,
}: WebLayoutProps) {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		if (typeof window === "undefined") return;

		const mediaQuery = window.matchMedia("(max-width: 768px)");
		requestAnimationFrame(() => {
			setIsMobile(mediaQuery.matches);
		});

		const handleResize = (e: MediaQueryListEvent) => {
			setIsMobile(e.matches);
		};

		mediaQuery.addEventListener("change", handleResize);
		return () => {
			mediaQuery.removeEventListener("change", handleResize);
		};
	}, []);

	const layoutContent = (
		<div className="bg-background w-full overflow-x-clip">
			{header && <Header />}
			<main className="min-h-screen">{children}</main>
			{footer && <Footer />}
			<CookieConsent />
		</div>
	);

	if (isMobile) {
		return layoutContent;
	}

	return (
		// <LenisProvider>
		<>
			{layoutContent}
		</>
		// </LenisProvider>
	);
}
