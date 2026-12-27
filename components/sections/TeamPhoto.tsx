"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import type { ImageData } from "@/data/types";
import { ui } from "@/data/ui";
import { fill } from "@/lib/fill";

/** Photo that opens larger in a pop-up. */
export function TeamPhoto({ image }: { image: ImageData }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={fill(ui.viewLarger, { label: image.alt })}
        onClick={() => setOpen(true)}
        className="block cursor-zoom-in! overflow-hidden rounded-2xl border border-gold/30 bg-obsidian"
      >
        <Photo image={image} className="h-auto w-full transition-transform duration-500 hover:scale-[1.03]" />
      </button>
      <Dialog open={open} onClose={close} label={image.alt} className="max-w-fit bg-transparent">
        <div className="relative">
          <Photo
            image={image}
            className="h-auto max-h-[85dvh] w-auto max-w-full rounded-2xl border border-gold/40"
          />
          <button
            type="button"
            onClick={close}
            aria-label={ui.closeImage}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border border-gold/55 bg-charcoal text-gold-light"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
      </Dialog>
    </>
  );
}
