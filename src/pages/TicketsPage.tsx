"use client";

import WebLayout from "../components/common/WebLayout";
import GetYourTicket from "../components/tickets/GetYourTicket";

export default function TicketsPage() {
  return (
    <WebLayout header={true} footer={true}>
      <div className="pt-28 md:pt-36 pb-16 bg-white min-h-[80vh] flex flex-col justify-center">
        <GetYourTicket />
      </div>
    </WebLayout>
  );
}
