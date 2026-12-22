import Script from "next/script";
import { GTM_ID, SITE_HOST } from "@/config/site";

/**
 * Google Tag Manager + click tracking. No client component needed:
 * both run as inline scripts loaded by next/script (afterInteractive).
 *
 * 1. Click tracker (always on): any element with data-track="whatsapp_click"
 *    or "call_click" pushes { event, service, vehicle, location } to
 *    window.dataLayer. Nothing personal is ever pushed.
 * 2. GTM loader: only runs on the production host (SITE_HOST) or when the URL
 *    has ?gtm_debug, so localhost, staging and preview hosts never load GTM.
 */
export function Analytics() {
  const tracker = `
window.dataLayer = window.dataLayer || [];
document.addEventListener("click", function (e) {
  var el = e.target && e.target.closest ? e.target.closest("[data-track]") : null;
  if (!el) return;
  window.dataLayer.push({
    event: el.getAttribute("data-track"),
    service: el.getAttribute("data-service") || "general",
    vehicle: el.getAttribute("data-vehicle") || "none",
    location: el.getAttribute("data-location") || "unknown"
  });
}, true);`;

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
