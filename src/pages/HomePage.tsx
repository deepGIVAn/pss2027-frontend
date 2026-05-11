"use client";

import WebLayout from "../components/common/WebLayout";
import GetInTouch from "../components/home/GetInTouch";
import HeroSection from "../components/home/HeroSection";

export default function HomePage() {
	return (
		<WebLayout>
			<HeroSection />
			<GetInTouch />
		</WebLayout>
	)
}
