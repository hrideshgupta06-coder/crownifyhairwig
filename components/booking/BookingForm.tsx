"use client";

import { Suspense, useCallback, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { RichText } from "@/components/ui/RichText";
import { booking } from "@/data/booking";
import { site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { readableDate, today } from "@/lib/dates";
import { fill } from "@/lib/fill";
import { whatsappLink } from "@/lib/messages";
import { isValidPhone } from "@/lib/phone";
import { ServiceFromUrl } from "./ServiceFromUrl";

const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light";
const fieldClass =
  "h-12 w-full rounded-xl border border-gold/55 bg-obsidian px-4 text-sm text-white transition-colors focus:border-gold-light aria-invalid:border-jaipur-text";

type RequiredField = "name" | "phone" | "date";
type Errors = Partial<Record<RequiredField, string>>;

const noSubscribe = () => () => {};
const openWhatsapp = (link: string) => window.open(link, "_blank", "noopener,noreferrer");

/** Checks the details, then opens WhatsApp with the finished message. */
export function BookingForm() {
  const id = useId();
  const serviceSelect = useRef<HTMLSelectElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);
  const selectService = useCallback((name: string) => {
    if (serviceSelect.current) serviceSelect.current.value = name;
  }, []);
  const earliestDate = useSyncExternalStore(noSubscribe, today, () => undefined);
  const { fields } = booking;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    if (read("website")) return; // Only spam bots fill this in.

    const next: Errors = {};
    if (!read("name")) next.name = fields.name.error;
    if (!isValidPhone(read("phone"))) next.phone = fields.phone.error;
    if (!read("date") || read("date") < today()) next.date = fields.date.error;
    setErrors(next);
    setSentLink(null);
    const firstInvalid = (["name", "phone", "date"] as const).find((key) => next[key]);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLInputElement).focus();
      return;
    }

    const link = whatsappLink(
      fill(booking.messages.whatsappBooking, {
        name: read("name"),
        phone: read("phone"),
        service: read("service"),
        date: readableDate(read("date"), site.locale.replace("_", "-")),
        time: read("time"),
      }),
    );
    openWhatsapp(link);
    trackEvent("booking_whatsapp_opened", { service: read("service") });
    setSentLink(link);
  }

  const label = (key: RequiredField) => (
    <label htmlFor={`${id}-${key}`} className={labelClass}>
      {fields[key].label} <span aria-hidden="true">{booking.requiredMark}</span>
    </label>
  );
  const inputProps = (key: RequiredField) => ({
    id: `${id}-${key}`,
    name: key,
    required: true,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
    onChange: () => {
      if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }));
    },
  });
  const error = (key: RequiredField) =>
    errors[key] && (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-xs font-semibold text-jaipur-text">
        {errors[key]}
      </p>
    );

  return (
    <form
      onSubmit={handleSubmit}
      // A changed form no longer matches the message that was opened.
      onChange={() => setSentLink(null)}
      noValidate
      className="booking-form mx-auto max-w-2xl space-y-5 rounded-3xl border border-gold/40 bg-charcoal/90 p-5 shadow-2xl sm:p-8"
    >
      <Suspense>
        <ServiceFromUrl onFound={selectService} />
      </Suspense>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name")}
          <input
            {...inputProps("name")}
            type="text"
            autoComplete="name"
            placeholder={fields.name.placeholder}
            className={fieldClass}
          />
          {error("name")}
        </div>
        <div>
          {label("phone")}
          <input
            {...inputProps("phone")}
            type="tel"
            autoComplete="tel"
            placeholder={fields.phone.placeholder}
            className={fieldClass}
          />
          {error("phone")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-service`} className={labelClass}>
          {fields.service.label}
        </label>
        <select ref={serviceSelect} id={`${id}-service`} name="service" className={fieldClass}>
          {booking.options.map((group) => (
            <optgroup key={group.group} label={group.group}>
              {group.items.map((item) => (
                <option key={item.slug}>{item.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("date")}
          <input {...inputProps("date")} type="date" min={earliestDate} className={`${fieldClass} scheme-dark`} />
          {error("date")}
        </div>
        <div>
          <label htmlFor={`${id}-time`} className={labelClass}>
            {fields.time.label}
          </label>
          <select id={`${id}-time`} name="time" className={fieldClass}>
            {booking.timeSlots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 py-4 text-base font-bold text-obsidian hover:opacity-95"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
        {booking.submitLabel}
      </button>
      <div role="status" className="text-center text-sm text-gray-200 empty:hidden">
        {sentLink && (
          <>
            <p>{booking.sent.text}</p>
            {/* A button, not a link: Google Analytics can record link addresses, and this one holds personal details. */}
            <button
              type="button"
              onClick={() => openWhatsapp(sentLink)}
              className="mt-1 py-1 font-semibold text-gold-light underline underline-offset-2"
            >
              {booking.sent.retryLabel}
            </button>
          </>
        )}
      </div>
      <a
        href={site.phone.href}
        className="block rounded-xl border border-gold/55 bg-obsidian px-5 py-3 text-center text-sm font-semibold text-gold-light hover:border-gold-light"
      >
        {booking.callLabel}
      </a>
      <p className="text-center text-[11px] leading-relaxed text-gray-400">
        <RichText text={booking.privacyNote} />
      </p>
    </form>
  );
}
