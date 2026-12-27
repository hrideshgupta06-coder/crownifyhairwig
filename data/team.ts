import { site } from "./site";
import type { SectionHeadingData, TeamMember } from "./types";

export const teamHeading: SectionHeadingData = {
  eyebrow: "Meet Our Experts",
  title: "The People Behind Crownify",
  intro:
    "Meet the team who will personally guide your consultation, hair matching and fitting at our Pratap Nagar studio.",
};

const studioPhone = { label: `Call Studio: ${site.phone.short}`, href: site.phone.href };

export const team: TeamMember[] = [
  {
    name: "Dr. Chetan Kumar Gupta",
    role: "Owner",
    bio: "Owner of Crownify Hair Wig Studio, Sector-19, Pratap Nagar, Jaipur.",
    image: {
      src: "/images/team-dr-chetan-kumar-gupta.webp",
      alt: "Dr. Chetan Kumar Gupta – Owner, Crownify Hair Wig Studio",
      width: 1000,
      height: 1000,
    },
    phone: studioPhone,
  },
  {
    name: "Dr. Satish Chand",
    role: "MD Acupuncturist",
    bio: "26+ years of experience in wig & hair solutions. Personalised consultation for non-surgical hair replacement.",
    image: {
      src: "/images/team-dr-satish-chand.webp",
      alt: "Dr. Satish Chand – MD Acupuncturist, Crownify Hair Wig Studio",
      width: 1000,
      height: 1067,
    },
    phone: studioPhone,
  },
  {
    name: "Hridesh Kumar Gupta",
    role: "Managing Associate",
    bio: "Managing Associate at Crownify — reach him directly for appointments and enquiries.",
    image: {
      src: "/images/team-hridesh-kumar-gupta.webp",
      alt: "Hridesh Kumar Gupta – Managing Associate, Crownify Hair Wig Studio",
      width: 1000,
      height: 1000,
    },
    phone: { label: "Call Hridesh: 79765 04333", href: "tel:+917976504333" },
  },
];
