import { consent } from "../consent";
import { site } from "../site";
import type { LegalDocument } from "../types";

export const cookiePolicy: LegalDocument = {
  seo: {
    title: "Cookie Policy | Crownify Hair Wig Studio",
    description:
      "What the Crownify Hair Wig Studio website saves in your browser, when Google Maps loads, and how to change your choice.",
    path: "/cookie-policy/",
    label: "Cookie Policy",
  },
  title: "Cookie Policy",
  intro:
    "Cookies and browser storage let a website save small pieces of information on your device. This page lists what this website uses.",
  sections: [
    {
      heading: "Necessary",
      blocks: [
        `We save one item in your browser's local storage, named “${consent.storageKey}”. It records your privacy choice and when you made it. It is not a cookie, it is not sent to us, and it stays until you clear your browser data.`,
        "The website itself sets no cookies.",
      ],
    },
    {
      heading: "Google Maps (only with your permission)",
      blocks: [
        "The contact section can show an embedded Google map. It loads only if you choose “Accept all”, turn on Google Maps in your preferences, or select “Load map”.",
        "When it loads, Google receives data such as your IP address and browser details, and may set or read its own cookies. Google decides what those are and how long they last. See [Google's Privacy Policy](https://policies.google.com/privacy).",
      ],
    },
    {
      heading: "Analytics and marketing",
      blocks: [
        "We do not use analytics or marketing cookies. If that changes, we will update this page and ask for your consent first.",
      ],
    },
    {
      heading: "Links that open other services",
      blocks: [
        "WhatsApp, Gmail, and Google Maps links open those services only when you select them. They may use cookies under their own policies.",
      ],
    },
    {
      heading: "Changing your choice",
      blocks: [
        "Select “Cookie Settings” in the footer of any page to change your choice. Turning Google Maps off removes the map from the page. To delete cookies Google has already set, clear them in your browser settings.",
      ],
    },
    {
      heading: "Contact",
      blocks: [
        `Questions? Email [${site.email}](mailto:${site.email}). Our [Privacy Policy](/privacy-policy/) explains how we handle personal data.`,
      ],
    },
  ],
};
