import WebLayout from "../components/common/WebLayout";
import AgendaHero from "../components/agenda/AgendaHero";
import AgendaTimeline from "../components/agenda/AgendaTimeline";

export default function AgendaPage() {
  return (
    <WebLayout header={true} footer={true}>
      <AgendaHero />
      <AgendaTimeline />
    </WebLayout>
  );
}
