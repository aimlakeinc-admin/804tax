"use client";

import { FormEvent, useState } from "react";
import { trackableEvents } from "@/config/analytics";
import { services } from "@/config/services";
import { trackEvent } from "@/lib/analytics/track";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type FormState = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

export function ConsultationForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.message ?? "Submission failed");
      }
      trackEvent(trackableEvents.consultationSubmit, {
        service: String(payload.service ?? ""),
        client_type: String(payload.clientType ?? ""),
        location_preference: String(payload.locationPreference ?? ""),
      });
      setState("success");
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-primary/30 bg-secondary p-6 text-sm">
        <p className="font-semibold text-foreground">Request received</p>
        <p className="mt-2 text-muted">
          We will contact you to confirm your appointment. For urgent matters,
          call us directly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("space-y-4", compact ? "" : "rounded-2xl border border-border bg-white p-6")}
    >
      <HoneypotField />

      <FormRow>
        <label className="text-sm font-medium" htmlFor="fullName">
          Full name
        </label>
        <input id="fullName" name="fullName" required className={inputClass} autoComplete="name" />
      </FormRow>

      <FormRow>
        <label className="text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input id="email" name="email" type="email" required className={inputClass} autoComplete="email" />
      </FormRow>

      <FormRow>
        <label className="text-sm font-medium" htmlFor="phone">
          Telephone
        </label>
        <input id="phone" name="phone" type="tel" required className={inputClass} autoComplete="tel" />
      </FormRow>

      <FormRow>
        <label className="text-sm font-medium" htmlFor="service">
          Required service
        </label>
        <select id="service" name="service" required className={inputClass} defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </FormRow>

      <ClientTypeFieldset />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormRow>
          <label className="text-sm font-medium" htmlFor="preferredDate">
            Preferred appointment date
          </label>
          <input id="preferredDate" name="preferredDate" type="date" className={inputClass} />
        </FormRow>
        <FormRow>
          <label className="text-sm font-medium" htmlFor="locationPreference">
            Location or method
          </label>
          <select id="locationPreference" name="locationPreference" className={inputClass} defaultValue="toronto">
            <option value="toronto">Toronto office</option>
            <option value="virtual">Virtual meeting</option>
            <option value="phone">Phone call</option>
          </select>
        </FormRow>
      </div>

      <FormRow>
        <label className="text-sm font-medium" htmlFor="message">
          Message (optional)
        </label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
      </FormRow>

      <label className="flex items-start gap-2 text-sm text-muted">
        <input type="checkbox" name="consent" value="true" required className="mt-1" />
        <span>
          I consent to 804 Tax & Accounting Inc. contacting me about this request
          in accordance with the{" "}
          <a href="/privacy-policy" className="text-primary underline">
            privacy policy
          </a>
          .
        </span>
      </label>

      {error ? (
        <p role="alert" className="text-sm text-accent">
          {error}
        </p>
      ) : null}

      <Button type="submit" className="w-full sm:w-auto">
        {state === "submitting" ? "Sending…" : "Submit request"}
      </Button>
    </form>
  );
}

function HoneypotField() {
  return (
    <div className="hidden" aria-hidden>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="space-y-1.5">{children}</div>;
}

function ClientTypeFieldset() {
  return (
    <fieldset className="space-y-1.5 border-0 p-0">
      <legend className="text-sm font-medium">Individual or business</legend>
      <div className="flex gap-4 pt-1 text-sm">
        <label className="flex items-center gap-2">
          <input type="radio" name="clientType" value="individual" defaultChecked required />
          Individual
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name="clientType" value="business" required />
          Business
        </label>
      </div>
    </fieldset>
  );
}