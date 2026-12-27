import { site } from "../site";
import type { LegalDocument } from "../types";
import { businessIdentity } from "./common";

export const termsAndConditions: LegalDocument = {
  seo: {
    title: "Terms and Conditions | Crownify Hair Wig Studio",
    description:
      "Terms for using the Crownify Hair Wig Studio website and for requesting appointments at our Pratap Nagar, Jaipur studio.",
    path: "/terms-and-conditions/",
    label: "Terms and Conditions",
  },
  title: "Terms and Conditions",
  intro: `These terms apply when you use ${site.url} or request an appointment with ${businessIdentity.tradingName}. If you do not agree with them, please do not use the website.`,
  sections: [
    {
      heading: "Who we are",
      blocks: [
        `The website is run by ${businessIdentity.legalName}, trading as ${businessIdentity.tradingName}, ${site.address.full}.`,
      ],
    },
    {
      heading: "Using the website",
      blocks: [
        "You may use the website for personal, lawful purposes. You must not try to damage it, disrupt it, or gain access to parts of it that are not public.",
      ],
    },
    {
      heading: "Appointments",
      blocks: [
        {
          list: [
            "Completing the booking form does not make a booking. You must send us the prepared message on WhatsApp.",
            "Your appointment is confirmed only when we contact you to confirm the slot.",
            "The first private consultation is free.",
            "Please give accurate contact details so that we can reach you.",
          ],
        },
        "[TODO: rescheduling, late arrival and no-show policy]",
      ],
    },
    {
      heading: "Prices and payment",
      blocks: [
        "This website does not list prices or take payments. The price depends on the base material and hair density you choose, and we give you an exact quote at the studio.",
        "[TODO: accepted payment methods, deposits and taxes]",
      ],
    },
    {
      heading: "Cancellations, refunds and guarantees",
      blocks: ["[TODO: cancellation, refund, replacement and warranty terms for custom-made hair systems]"],
    },
    {
      heading: "Your health and safety",
      blocks: [
        "Tell us before any fitting if you have a scalp condition, an allergy or sensitive skin. We recommend a patch test before any adhesive or tape is used. Please also read our [Disclaimer](/disclaimer/).",
      ],
    },
    {
      heading: "Content on this website",
      blocks: [
        "The text, logo, photos and design belong to us or are used with permission. Please ask before copying or republishing them.",
      ],
    },
    {
      heading: "Links to other services",
      blocks: [
        "The website links to services such as WhatsApp, Gmail and Google Maps. We do not control them, and their own terms apply.",
      ],
    },
    {
      heading: "Our responsibility",
      blocks: [
        "We try to keep the website accurate and available, but we cannot promise that it will always be free of errors or interruptions. Nothing in these terms limits any right or liability that cannot be limited by law, including your rights as a consumer.",
      ],
    },
    {
      heading: "Governing law",
      blocks: [
        "These terms are governed by the laws of India. [TODO: confirm which courts have jurisdiction, for example Jaipur, Rajasthan]",
      ],
    },
    {
      heading: "Changes and contact",
      blocks: [
        `We may update these terms and will change the date at the top when we do. Questions? Email [${site.email}](mailto:${site.email}) or call [${site.phone.display}](${site.phone.href}).`,
      ],
    },
  ],
};
