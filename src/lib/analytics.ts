// Events pushed to GTM's dataLayer. In GTM, create a "Custom Event" trigger
// for each name below and send it to GA4 (mark them as key events there).

export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "generate_lead";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(event: AnalyticsEventName, params: Record<string, string> = {}) {
  window.dataLayer ??= [];
  window.dataLayer.push({ event, ...params });
}
