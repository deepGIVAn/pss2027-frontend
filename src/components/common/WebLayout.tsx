'use client';

import Footer from "./Footer";
import Header from "./Header";
import LenisProvider from "./LenisProvider";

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
	return (
		<LenisProvider>
			<div className="bg-background w-screen overflow-x-clip">
				{header && <Header />}
				<main className="min-h-screen">{children}</main>
				{footer && <Footer />}
			</div>
		</LenisProvider>
	)
}
