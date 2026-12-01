import { analytics } from "@/config/analytics";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push a GTM-compatible event when analytics is enabled. */
export function trackEvent(event: string, detail?: Record<string, unknown>) {
  if (!analytics.enabled || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...detail });
}