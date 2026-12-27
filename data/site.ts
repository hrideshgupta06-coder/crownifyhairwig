/** Business details. Every page, link and structured-data block reads from here. */
const phoneDigits = "918905013579";
const email = "crownifyhairwig@gmail.com";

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
    display: "+91 89050 13579",
    short: "89050 13579",
    href: `tel:+${phoneDigits}`,
    schema: "+91-8905013579",
  },
  whatsappNumber: phoneDigits,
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
