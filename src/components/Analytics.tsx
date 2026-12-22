import Script from "next/script";
import { GTM_ID, SITE_HOST } from "@/config/site";
import { EVENT_TIMEOUT_MS } from "@/lib/track";

/**
 * Google Tag Manager + click tracking. No client component needed:
 * both run as inline scripts loaded by next/script (afterInteractive).
 *
 * 1. Click tracker: a click on any <a data-track="whatsapp_click|call_click">
 *    pushes { event, service, vehicle, location } to window.dataLayer with
 *    eventCallback + eventTimeout, and navigates in the callback, so the GTM hit
 *    is not lost when WhatsApp or the dialer takes over. A fallback timer
 *    navigates if GTM is not loaded. Ctrl/Cmd/Shift/middle clicks are only
 *    tracked, not intercepted. Without JS the links still work as normal <a href>.
 *    Same logic as pushAndNavigate() in src/lib/track.ts (used by the booking form).
 * 2. GTM loader: only runs on the production host (SITE_HOST) or when the URL
 *    has ?gtm_debug, so localhost, staging and preview hosts never load GTM.
 */
export function Analytics() {
  const tracker = `
window.dataLayer = window.dataLayer || [];
document.addEventListener("click", function (e) {
  var el = e.target && e.target.closest ? e.target.closest("a[data-track]") : null;
  if (!el) return;
  var data = {
    event: el.getAttribute("data-track"),
    service: el.getAttribute("data-service") || "general",
    vehicle: el.getAttribute("data-vehicle") || "none",
    location: el.getAttribute("data-location") || "unknown"
  };
  var href = el.getAttribute("href");
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || el.target === "_blank" || !href) {
    window.dataLayer.push(data);
    return;
  }
  e.preventDefault();
  var done = false;
  var go = function () { if (done) return; done = true; window.location.href = href; };
  data.eventCallback = go;
  data.eventTimeout = ${EVENT_TIMEOUT_MS};
  window.dataLayer.push(data);
  setTimeout(go, window.google_tag_manager ? ${EVENT_TIMEOUT_MS + 200} : 0);
});`;

  const gtm = `
(function (w, d, host, id) {
  if (w.location.hostname !== host && w.location.search.indexOf("gtm_debug") === -1) return;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  var s = d.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id);
  d.head.appendChild(s);
})(window, document, ${JSON.stringify(SITE_HOST)}, ${JSON.stringify(GTM_ID)});`;

  return (
    <>
      <Script id="click-tracker" strategy="afterInteractive">
        {tracker}
      </Script>
      <Script id="gtm-loader" strategy="afterInteractive">
        {gtm}
      </Script>
    </>
  );
}
