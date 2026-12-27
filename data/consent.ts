import { env } from "./env";
import type { ConsentCategory, OptionalConsentId } from "./types";

type OptionalCategory = ConsentCategory & { id: OptionalConsentId };

/** Offered only when a Google Analytics ID is set. */
const analytics: OptionalCategory = {
  id: "analytics",
  name: "Analytics",
  description:
    "Lets us use Google Analytics to count visits and see which pages and contact buttons are used. Google receives data such as your IP address and browser details, and sets cookies.",
  required: false,
};

const maps: OptionalCategory = {
  id: "maps",
  name: "Google Maps",
  description:
    "Shows our studio on an embedded Google map. Google receives your IP address and may set its own cookies.",
  required: false,
};

export const optionalCategories: OptionalCategory[] = env.gaId ? [analytics, maps] : [maps];

export const consent = {
  /** Browser storage key. */
  storageKey: "crownify-consent",
  /** Increase this number to ask every visitor again, e.g. after adding a category. */
  version: 1,
  banner: {
    label: "Cookie consent",
    title: "Your privacy choices",
    text: env.gaId
      ? "We only use what the site needs to work. With your permission we also use Google Analytics to understand visits and load Google Maps. Both can set cookies and share data with Google. Read our [Cookie Policy](/cookie-policy/)."
      : "We only use what the site needs to work. With your permission we also load Google Maps, which may set cookies and share data with Google. Read our [Cookie Policy](/cookie-policy/).",
    accept: "Accept all",
    reject: "Reject all",
    manage: "Manage preferences",
  },
  preferences: {
    title: "Manage preferences",
    text: "Choose what we may load. You can change this at any time from “Cookie Settings” in the footer.",
    save: "Save preferences",
    alwaysOn: "Always on",
  },
  categories: [
    {
      id: "necessary",
      name: "Necessary",
      description: "Remembers your privacy choice in your browser so we do not ask on every visit.",
      required: true,
    },
    ...optionalCategories,
  ] satisfies ConsentCategory[],
  map: {
    title: "Crownify Hair Wig Studio on Google Maps",
    placeholderTitle: "Map not loaded",
    placeholderText:
      "Loading the map shares data such as your IP address with Google. Choosing “Load map” saves your permission for Google Maps.",
    load: "Load map",
    open: "Open in Google Maps",
  },
};
