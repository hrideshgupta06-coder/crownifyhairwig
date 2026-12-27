import { env } from "../env";
import { site } from "../site";
import type { LegalDocument } from "../types";
import { businessIdentity } from "./common";

export const privacyPolicy: LegalDocument = {
  seo: {
    title: "Privacy Policy | Crownify Hair Wig Studio",
    description:
      "How Crownify Hair Wig Studio, Jaipur handles your details when you use this website, book a consultation or contact us.",
    path: "/privacy-policy/",
    label: "Privacy Policy",
  },
  title: "Privacy Policy",
  intro: `This policy explains what personal data ${businessIdentity.tradingName} handles through ${site.url}, why, and what choices you have. It is written with India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the Digital Personal Data Protection Rules, 2025 in mind.`,
  sections: [
    {
      heading: "Who we are",
      blocks: [
        `This website is run by ${businessIdentity.legalName}, trading as ${businessIdentity.tradingName}, ${site.address.full}.`,
        `Email: [${site.email}](mailto:${site.email}). Phone: [${site.phone.display}](${site.phone.href}).`,
      ],
    },
    {
      heading: "What we collect",
      blocks: [
        {
          list: [
            "**Booking details:** your name, mobile number, the service or style you chose, and your preferred date and time slot.",
            "**Messages and calls:** whatever you choose to tell us by phone, WhatsApp or email. This may include details about your scalp, skin or hair loss.",
            "**Technical data:** our web server may record standard log data such as your IP address, browser type, the page requested and the time. [TODO: confirm what the server logs and for how long]",
            "**Privacy choice:** your cookie choice, saved only in your own browser.",
          ],
        },
        ...(env.gaId
          ? [
              "**Analytics, only with your permission:** Google Analytics records the pages you visit, taps on our call, email and WhatsApp buttons, the service chosen when a booking message is opened, and your approximate location, device and browser. We do not send it your name, phone number or message.",
              "We do not use advertising tools on this website, and it has no user accounts or online payments.",
            ]
          : [
              "We do not use analytics, advertising or tracking tools on this website, and it has no user accounts or online payments.",
            ]),
      ],
    },
    {
      heading: "How the booking form works",
      blocks: [
        "The form does not send your details to us or store them on our server. It prepares a WhatsApp message in your browser. When you select the WhatsApp button, that message is passed to WhatsApp, and we receive it only if you then send it.",
      ],
    },
    {
      heading: "Why we use your data",
      blocks: [
        {
          list: [
            "To reply to you and to arrange, confirm or change your appointment.",
            "To advise you on suitable hair systems and check for skin sensitivities you tell us about.",
            "To keep the website secure and working.",
            ...(env.gaId ? ["To understand how the website is used and improve it, if you allow analytics."] : []),
            "To meet legal duties that apply to us.",
          ],
        },
        "We use the details you send for the purpose you sent them. If we want to use them for anything else, such as promotional messages or publishing your photos, we will ask for your consent first.",
      ],
    },
    {
      heading: "Who else receives your data",
      blocks: [
        "We do not sell your personal data. These services are involved when you use them:",
        {
          list: [
            "**WhatsApp (Meta)**, if you message us there.",
            `**Google**, if you email us${site.email.endsWith("@gmail.com") ? " (our mailbox is with Gmail)" : ""}, open a Google Maps or review link, or allow the embedded map${env.gaId ? " or analytics" : ""}.`,
            "**Amazon Web Services**, which hosts this website.",
          ],
        },
        "These companies handle data under their own privacy policies and may process it outside India. We may also share data when the law requires it.",
      ],
    },
    {
      heading: "How long we keep it",
      blocks: [
        "We keep booking and enquiry messages only as long as we need them for your appointment, follow-up care or legal duties. [TODO: confirm retention periods for messages, client records and server logs]",
      ],
    },
    {
      heading: "Your rights",
      blocks: [
        "Under the DPDP Act, as its provisions take effect, you may:",
        {
          list: [
            "ask for a summary of the personal data we hold about you and how we use it",
            "ask us to correct, complete, update or erase it",
            "withdraw your consent at any time, as easily as you gave it",
            "nominate someone to use your rights if you die or become unable to",
            "raise a grievance with us, and then complain to the Data Protection Board of India",
          ],
        },
        `To use any of these rights, email [${site.email}](mailto:${site.email}). We may need to confirm your identity first.`,
      ],
    },
    {
      heading: "Grievances",
      blocks: [
        `Contact ${businessIdentity.grievanceContact} at [${site.email}](mailto:${site.email}) or [${site.phone.display}](${site.phone.href}). We will reply within [TODO: response time].`,
      ],
    },
    {
      heading: "Children",
      blocks: [
        "This website is meant for adults. If you are under 18, please ask a parent or guardian to contact us for you.",
      ],
    },
    {
      heading: "Security",
      blocks: [
        "The website uses an encrypted HTTPS connection. No method of sending or storing data is completely secure, so please share only what is needed for your enquiry.",
      ],
    },
    {
      heading: "Changes to this policy",
      blocks: [
        "We will post any changes on this page and update the date at the top. See also our [Cookie Policy](/cookie-policy/).",
      ],
    },
  ],
};
