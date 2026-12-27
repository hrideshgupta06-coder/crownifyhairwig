/**
 * Reads the optional settings from .env.local (or from GitHub variables when deploying).
 * An empty setting is undefined, and the value in the data files is used instead.
 * A setting that is filled in wrongly stops the build with a clear message.
 */
function read(name: string, value: string | undefined, pattern: RegExp, example: string): string | undefined {
  const text = value?.trim();
  if (!text) return undefined;
  if (!pattern.test(text)) throw new Error(`${name} is not valid: "${text}". Example: ${example}`);
  return text;
}

/** Digits with country code. A 10-digit Indian number gets 91 in front. */
function readPhone(name: string, value: string | undefined): string | undefined {
  const digits = read(name, value, /^\+?[\d\s()-]{10,20}$/, "+919876543210")?.replace(/\D/g, "");
  return digits?.length === 10 ? `91${digits}` : digits;
}

const readUrl = (name: string, value: string | undefined) =>
  read(name, value, /^https:\/\/[^\s"<>]+\.[^\s"<>]+$/, "https://www.instagram.com/yourname/");

// Next.js replaces each process.env.NEXT_PUBLIC_... below when it builds, so the names must be written in full.
export const env = {
  gaId: read("NEXT_PUBLIC_GA_ID", process.env.NEXT_PUBLIC_GA_ID, /^G-[A-Z0-9]{4,}$/, "G-M7NL1KT4J0"),
  phone: readPhone("NEXT_PUBLIC_PHONE", process.env.NEXT_PUBLIC_PHONE),
  whatsapp: readPhone("NEXT_PUBLIC_WHATSAPP", process.env.NEXT_PUBLIC_WHATSAPP),
  email: read("NEXT_PUBLIC_EMAIL", process.env.NEXT_PUBLIC_EMAIL, /^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/, "name@example.com"),
  instagram: readUrl("NEXT_PUBLIC_INSTAGRAM_URL", process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  facebook: readUrl("NEXT_PUBLIC_FACEBOOK_URL", process.env.NEXT_PUBLIC_FACEBOOK_URL),
  youtube: readUrl("NEXT_PUBLIC_YOUTUBE_URL", process.env.NEXT_PUBLIC_YOUTUBE_URL),
};
