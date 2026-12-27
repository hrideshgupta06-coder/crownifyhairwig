import Link from "next/link";
import { Fragment } from "react";
import type { RichString } from "@/data/types";
import { fill } from "@/lib/fill";

const PATTERN = /(\*\*.+?\*\*|__.+?__|\[[^\]]+\]\([^)]+\))/g;

/** Renders the small markup described in data/types.ts. Values are inserted as plain text. */
export function RichText({ text, values = {} }: { text: RichString; values?: Record<string, string> }) {
  return text.split(PATTERN).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-gold-light">
          {fill(part.slice(2, -2), values)}
        </strong>
      );
    }
    if (part.startsWith("__")) {
      return (
        <strong key={index} className="text-white">
          {fill(part.slice(2, -2), values)}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const className = "text-gold-light underline underline-offset-2 hover:text-white";
      return link[2].startsWith("/") ? (
        <Link key={index} href={link[2]} className={className}>
          {link[1]}
        </Link>
      ) : (
        <a key={index} href={link[2]} className={className}>
          {link[1]}
        </a>
      );
    }
    return <Fragment key={index}>{fill(part, values)}</Fragment>;
  });
}
