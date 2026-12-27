import { site } from "../site";
import type { LegalDocument } from "../types";

export const disclaimer: LegalDocument = {
  seo: {
    title: "Disclaimer | Crownify Hair Wig Studio",
    description:
      "Important information about results, photos, skin sensitivity and the cosmetic nature of hair patches and wigs at Crownify, Jaipur.",
    path: "/disclaimer/",
    label: "Disclaimer",
  },
  title: "Disclaimer",
  intro: "Please read this information about our hair systems and the content on this website.",
  sections: [
    {
      heading: "Cosmetic solutions, not medical treatment",
      blocks: [
        "Hair patches, wigs and hair systems are cosmetic solutions. They do not treat or cure hair loss. Nothing on this website is medical advice. If you are worried about hair loss or a scalp condition, please see a qualified doctor.",
      ],
    },
    {
      heading: "Skin sensitivity",
      blocks: [
        "Some people react to adhesives or tapes. Tell us about any scalp condition, allergy or sensitive skin during your consultation. We recommend a patch test before any adhesive or tape is used. If you notice irritation, contact us and seek medical advice.",
      ],
    },
    {
      heading: "Results vary",
      blocks: [
        "Results, fitting time, comfort and how long a hair system lasts differ from person to person. They depend on the base, your hair and scalp, your lifestyle and regular maintenance. Statements on this website describe what we aim for and are not a promise of a particular result.",
      ],
    },
    {
      heading: "Photos and illustrations",
      blocks: [
        "The before and after sliders show members of the Crownify team. The Transformation Showcase images are illustrations. Your own look may be different.",
      ],
    },
    {
      heading: "Professional titles",
      blocks: [
        "Titles and qualifications shown for team members are given for information. [TODO: confirm each person's qualification and registration details]",
      ],
    },
    {
      heading: "Accuracy",
      blocks: [
        `We try to keep this website up to date, but services, timings and availability can change. Please call [${site.phone.display}](${site.phone.href}) to confirm before you visit.`,
      ],
    },
  ],
};
