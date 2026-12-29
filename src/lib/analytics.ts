declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type GAEventName = "klik_whatsapp" | "submit_form" | "unduh_katalog";

export function trackEvent(
  eventName: GAEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
