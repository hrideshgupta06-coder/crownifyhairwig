"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  /** id of the heading that names the dialog, or a label when it has no heading. */
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Wrapper around the native <dialog>, which keeps focus inside,
 * closes on Escape and returns focus to the control that opened it.
 */
export function Dialog({ open, onClose, labelledBy, label, className = "", children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto overscroll-contain ${className}`}
    >
      {open && children}
    </dialog>
  );
}
