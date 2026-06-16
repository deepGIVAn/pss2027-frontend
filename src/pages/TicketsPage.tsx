"use client";

import WebLayout from "../components/common/WebLayout";
import GetYourTicket from "../components/tickets/GetYourTicket";

export default function TicketsPage() {
  return (
    <WebLayout header={true} footer={true}>
      <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center bg-white px-4 pt-36 pb-20 overflow-hidden">
        {/* Modern grid background pattern */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <GetYourTicket />
      </section>
    </WebLayout>
  );
}
