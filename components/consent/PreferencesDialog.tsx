"use client";

import type { FormEvent } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { consent } from "@/data/consent";
import { ui } from "@/data/ui";

interface Props {
  open: boolean;
  mapsAllowed: boolean;
  onSave: (maps: boolean) => void;
  onClose: () => void;
}

const actionButton = "rounded-xl px-5 py-3 text-sm font-bold";

export function PreferencesDialog({ open, mapsAllowed, onSave, onClose }: Props) {
  const { preferences, banner, categories } = consent;

  const finish = (maps: boolean) => {
    onSave(maps);
    onClose();
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    finish(new FormData(event.currentTarget).has("maps"));
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="preferences-title"
      className="max-w-lg rounded-3xl border border-gold/50 bg-charcoal text-gray-100 shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.close}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-gold/55 bg-obsidian text-gold-light hover:border-gold-light"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
        <h2 id="preferences-title" className="pr-12 font-cinzel text-xl font-bold text-gold-light">
          {preferences.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-300">{preferences.text}</p>

        <div className="mt-5 space-y-3">
          {categories.map((category) => (
            <div key={category.id} className="rounded-2xl border border-gold/25 bg-obsidian p-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor={`consent-${category.id}`} className="font-semibold text-gold-light">
                  {category.name}
                </label>
                <span className="flex items-center gap-2 text-xs text-gray-300">
                  {category.required && preferences.alwaysOn}
                  <input
                    id={`consent-${category.id}`}
                    name={category.id}
                    type="checkbox"
                    disabled={category.required}
                    defaultChecked={category.required || mapsAllowed}
                    aria-describedby={`consent-${category.id}-text`}
                    className="h-6 w-6 accent-gold"
                  />
                </span>
              </div>
              <p id={`consent-${category.id}-text`} className="mt-2 text-xs leading-relaxed text-gray-400">
                {category.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <button type="button" className={`${actionButton} bg-gold-gradient text-obsidian`} onClick={() => finish(true)}>
            {banner.accept}
          </button>
          <button type="button" className={`${actionButton} bg-gold-gradient text-obsidian`} onClick={() => finish(false)}>
            {banner.reject}
          </button>
          <button
            type="submit"
            className={`${actionButton} col-span-2 border border-gold/55 bg-obsidian text-gold-light hover:border-gold-light`}
          >
            {preferences.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
