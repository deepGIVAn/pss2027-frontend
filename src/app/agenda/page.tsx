import type { Metadata } from "next";
import AgendaPage from "@/src/pages/AgendaPage";

export const metadata: Metadata = {
  title: "Agenda - PSS 2027",
  description:
    "Two-day programme of the Professional Speakers Summit 2027, 9th & 10th January 2027, New Delhi: keynotes, panel, book launch and more.",
};

export default function page() {
  return <AgendaPage />;
}
