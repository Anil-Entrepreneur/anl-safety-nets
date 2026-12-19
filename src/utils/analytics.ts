/**
 * Optional Google Analytics 4, Google Tag Manager, and Search Console verification helpers.
 * Nothing is loaded or sent unless valid non-empty IDs are configured in businessProfile.ts.
 */

import {
  GA4_MEASUREMENT_ID,
  GTM_CONTAINER_ID,
  GOOGLE_VERIFICATION_CODE
} from "../config/businessProfile";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalyticsAndVerification(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;

  // Inject Google Search Console verification tag only if configured
  if (GOOGLE_VERIFICATION_CODE && GOOGLE_VERIFICATION_CODE.trim().length > 0) {
    let meta = document.querySelector('meta[name="google-site-verification"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "google-site-verification");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", GOOGLE_VERIFICATION_CODE.trim());
  }

  // Initialize Google Analytics 4 only if GA4_MEASUREMENT_ID is configured
  if (GA4_MEASUREMENT_ID && /^G-[A-Z0-9]+$/i.test(GA4_MEASUREMENT_ID.trim())) {
    const gaId = GA4_MEASUREMENT_ID.trim();
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId, { send_page_view: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }

  // Initialize Google Tag Manager only if GTM_CONTAINER_ID is configured and not already in <head>
  if (GTM_CONTAINER_ID && /^GTM-[A-Z0-9]+$/i.test(GTM_CONTAINER_ID.trim())) {
    const gtmId = GTM_CONTAINER_ID.trim();
    const alreadyLoaded = Boolean(
      document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${gtmId}"]`)
    );
    if (!alreadyLoaded) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

      const gtmScript = document.createElement("script");
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(gtmScript);
    }
  }
}

function sendAnalyticsEvent(eventName: string, params: Record<string, string | undefined>): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackPhoneClick(location: string): void {
  sendAnalyticsEvent("phone_call_click", {
    interaction_location: location,
    phone_number: "+919577393999"
  });
}

export function trackWhatsAppClick(location: string, service?: string): void {
  sendAnalyticsEvent("whatsapp_enquiry_click", {
    interaction_location: location,
    service_name: service || "General Enquiry"
  });
}

export function trackQuoteSubmit(service: string, locality: string): void {
  sendAnalyticsEvent("quote_request_submit", {
    service_name: service,
    locality
  });
}

export function trackServicePageView(path: string, title: string): void {
  sendAnalyticsEvent("service_page_view", {
    page_path: path,
    page_title: title
  });
}
