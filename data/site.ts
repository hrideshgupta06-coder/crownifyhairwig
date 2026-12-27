import { env } from "./env";

/**
 * Business details. Every page, link and structured-data block reads from here.
 * Phone, WhatsApp and email come from the env file when set there; the values below are the fallback.
 */
const phoneDigits = env.phone ?? "918905013579";
const whatsappDigits = env.whatsapp ?? "918905013579";
const email = env.email ?? "crownifyhairwig@gmail.com";

/** Splits an Indian mobile number so it can be shown in two groups of five. */
const indian = /^91(\d{5})(\d{5})$/.exec(phoneDigits);
const phoneShort = indian ? `${indian[1]} ${indian[2]}` : `+${phoneDigits}`;

export const site = {
  url: "https://crownifywig.com",
  name: "Crownify Hair Wig Studio",
  brand: "CROWNIFY",
  brandSubtitle: "Hair Wig Studio",
  language: "en",
  locale: "en_IN",
  themeColor: "#090808",
  logo: {
    src: "/images/crownify-logo.webp",
    alt: "Crownify Hair Wig Studio logo – Hair Systems, Wigs, Hair Patches, Jaipur",
    width: 510,
    height: 510,
  },
  phone: {
    display: indian ? `+91 ${phoneShort}` : phoneShort,
    short: phoneShort,
    href: `tel:+${phoneDigits}`,
    schema: indian ? `+91-${indian[1]}${indian[2]}` : phoneShort,
  },
  whatsappNumber: whatsappDigits,
  whatsappIsPhone: whatsappDigits === phoneDigits,
  email,
  address: {
    full: "190/233, Sector-19, Near Saran Mata Temple, Pratap Nagar, Jaipur, Rajasthan 302033",
    short: "Sector-19, Pratap Nagar, Jaipur",
    street: "190/233, Sector-19, Near Saran Mata Temple, Pratap Nagar",
    city: "Jaipur",
    region: "Rajasthan",
    postalCode: "302033",
    country: "IN",
  },
  hours: {
    short: "Open All Days • 10 AM – 10 PM",
    long: "10:00 AM – 10:00 PM (Open All Days)",
    opens: "10:00",
    closes: "22:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  },
  maps: {
    link: "https://maps.google.com/?cid=15988729628151333292",
    embed:
      "https://maps.google.com/maps?q=Crownify%20Hair%20Wig%20Studio%2C%20190%2F233%20Sector%2019%2C%20Pratap%20Nagar%2C%20Jaipur%20302033&z=16&output=embed",
  },
};
