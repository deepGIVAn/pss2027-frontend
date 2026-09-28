import WebLayout from "../components/common/WebLayout";
import AccommodationHero from "../components/accommodation/AccommodationHero";
import StayDetails from "../components/accommodation/StayDetails";
import HowToBook from "../components/accommodation/HowToBook";
import RoomSharing from "../components/accommodation/RoomSharing";
import AtAGlance from "../components/accommodation/AtAGlance";
import NeedHelp from "../components/accommodation/NeedHelp";

export default function AccommodationPage() {
  return (
    <WebLayout>
      <AccommodationHero />
      <StayDetails />
      <HowToBook />
      <RoomSharing />
      <AtAGlance />
      <NeedHelp />
    </WebLayout>
  );
}
