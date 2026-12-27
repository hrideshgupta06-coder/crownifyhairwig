import { products } from "./products";
import { services } from "./services";
import { site } from "./site";
import type { SectionHeadingData } from "./types";

interface BookingOption {
  /** Used in links such as /book-appointment/?service=hair-bonding */
  slug: string;
  name: string;
}

const toOption = ({ slug, name }: BookingOption): BookingOption => ({ slug, name });

export const bookingHeading: SectionHeadingData = {
  eyebrow: "Private Appointment",
  title: "Book Free Consultation",
  intro: "Fill in your details and send them to us as a ready-made WhatsApp message.",
};

/**
 * Booking page text and the WhatsApp message it prepares.
 * Words in {braces} are filled in with what the visitor typed.
 */
export const booking = {
  headerButton: "Book Appointment",
  /** Choices in the "Select Service" list. New services and products appear automatically. */
  options: [
    { group: "General", items: [{ slug: "free-consultation", name: "Free Consultation" }] },
    { group: "Services", items: services.map(toOption) },
    { group: "Styles", items: products.map(toOption) },
  ],
  timeSlots: [
    "Morning (10:00 AM – 1:00 PM)",
    "Afternoon (1:00 PM – 5:00 PM)",
    "Evening (5:00 PM – 10:00 PM)",
  ],
  fields: {
    name: { label: "Full Name", placeholder: "Enter your full name", error: "Please enter your full name" },
    phone: {
      label: "Mobile Number",
      placeholder: "+91 98XXX XXXXX",
      error: "Please enter a valid 10-digit mobile number",
    },
    service: { label: "Select Service" },
    date: { label: "Preferred Date", error: "Please choose today or a later date" },
    time: { label: "Preferred Time Slot" },
  },
  requiredMark: "*",
  privacyNote:
    "Your details stay on your device until you send them to us yourself. See our [Privacy Policy](/privacy-policy/).",
  submitLabel: "Send Message on WhatsApp",
  /** Shown after WhatsApp opens. The link opens the same message again. */
  sent: {
    text: "WhatsApp should now be open. Press send there to finish your request. We will call you to confirm your slot.",
    retryLabel: "WhatsApp did not open? Try again",
  },
  callLabel: `Or Call ${site.phone.display}`,
  messages: {
    whatsappGeneral: "Hello Crownify Hair Wig Studio Jaipur, I would like to book a free consultation.",
    whatsappDirections: "Hello Crownify Hair Wig Studio Jaipur, please share directions to your studio.",
    /** *Stars* make text bold in WhatsApp. */
    whatsappBooking: [
      "Hello Crownify Hair Wig Studio Jaipur!",
      "",
      "*New Appointment Request*",
      "",
      "*Name:* {name}",
      "*Mobile:* {phone}",
      "*Service:* {service}",
      "*Preferred Date:* {date}",
      "*Time Slot:* {time}",
      "",
      "Please confirm my appointment. Thank you.",
    ].join("\n"),
    emailGeneralSubject: "Enquiry – Crownify Hair Wig Studio",
    emailGeneralBody:
      "Hello Crownify Hair Wig Studio,\n\nI would like to know more about your hair patch / wig services.\n\nName:\nMobile:\nService interested in:\nPreferred day & time:\n\nThank you.",
  },
};
