/**
 * Client-side helper: push a tracking event, then navigate.
 * The page may unload as soon as we navigate (WhatsApp, phone dialer), so the
 * event is pushed with GTM's eventCallback and we navigate inside it. A fallback
 * timer makes sure the user is never stuck when GTM is not loaded or blocked.
 * The same logic runs for plain links in the inline script in Analytics.tsx.
 */

export type TrackData = {
  event: "whatsapp_click" | "call_click" | "booking_form_submit";
  service: string;
  vehicle: string;
  location: string;
};

type DataLayerWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  google_tag_manager?: unknown;
};

export const EVENT_TIMEOUT_MS = 600;

export function pushAndNavigate(data: TrackData, href: string): void {
  const w = window as DataLayerWindow;
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    w.location.href = href;
  };
  w.dataLayer = w.dataLayer || [];
  // Only these keys plus GTM's callback fields. Never names, phone numbers or dates.
  w.dataLayer.push({ ...data, eventCallback: go, eventTimeout: EVENT_TIMEOUT_MS });
  // GTM loaded: wait for the callback (fallback slightly after eventTimeout). Not loaded: go now.
  w.setTimeout(go, w.google_tag_manager ? EVENT_TIMEOUT_MS + 200 : 0);
}
