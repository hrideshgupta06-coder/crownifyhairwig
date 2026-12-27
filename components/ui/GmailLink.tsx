"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { booking } from "@/data/booking";
import { gmailLink, mailtoLink } from "@/lib/messages";

const noSubscribe = () => () => {};
const isPhone = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

interface Props {
  label?: string;
  className?: string;
  children: ReactNode;
}

/** Opens the mail app on phones and Gmail's compose window on computers. */
export function GmailLink({
  label,
  className,
  children,
}: Props) {
  const useMailApp = useSyncExternalStore(noSubscribe, isPhone, () => true);
  const { emailGeneralSubject: subject, emailGeneralBody: body } = booking.messages;
  return (
    <a
      href={useMailApp ? mailtoLink(subject, body) : gmailLink(subject, body)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
    >
      {children}
    </a>
  );
}
