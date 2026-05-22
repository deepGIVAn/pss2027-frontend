"use client";

import WebLayout from "../common/WebLayout";
import CurtainLoader from "./CurtainLoader";

interface HomeLayoutProps {
  children: React.ReactNode;
  footer?: boolean;
  animate?: boolean;
  header?: boolean;
}

export default function HomeLayout({
  children,
  footer = true,
  animate = true,
  header = true,
}: HomeLayoutProps) {
  return (
    <WebLayout footer={footer} animate={animate} header={header}>
      <CurtainLoader>{children}</CurtainLoader>
    </WebLayout>
  );
}
