export const RESERVATIONS_EMAIL = "Reservations.himv@ihg.com";
export const PSS_EMAIL = "info@pss2027.com";
export const BOOKING_SUBJECT = "PSS2027 Conf – Reservation";
export const HELP_CONTACT_NAME = "Debashish Banerjee";
export const HELP_CONTACT_PHONE = "8851040564";

const BOOKING_BODY = [
  "Hello,",
  "",
  "I would like to reserve a room at the PSS 2027 delegate rate.",
  "",
  "Name (as per passport): ",
  "Address: ",
  "Nationality: ",
  "Check-in date: ",
  "Check-out date: ",
  "Number of nights: ",
  "Mode of payment: ",
  "",
  "Thank you.",
].join("\n");

export const BOOKING_MAILTO = `mailto:${RESERVATIONS_EMAIL}?cc=${PSS_EMAIL}&subject=${encodeURIComponent(
  BOOKING_SUBJECT
)}&body=${encodeURIComponent(BOOKING_BODY)}`;

export const ROOM_PARTNER_MAILTO = `mailto:${PSS_EMAIL}?subject=${encodeURIComponent(
  "PSS 2027 – Looking for a room partner"
)}`;

export const HELP_MAILTO = `mailto:${PSS_EMAIL}?subject=${encodeURIComponent(
  "PSS 2027 – Accommodation help"
)}`;

export const HELP_TEL = `tel:+91${HELP_CONTACT_PHONE}`;
