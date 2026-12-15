/**
 * Centralized SEO & Domain Configuration for ANL Safety Nets
 */

import { BUSINESS_PROFILE } from "./businessProfile";
import { LOCATION_CONFIG } from "./location";

export const SEO_CONFIG = {
  productionDomain: BUSINESS_PROFILE.productionDomain,

  siteName: BUSINESS_PROFILE.businessName,
  defaultTitle: "ANL Safety Nets | Safety Nets & Invisible Grills Tambaram",
  titleTemplate: `%s | ANL Safety Nets ${LOCATION_CONFIG.city}`,

  defaultDescription:
    "Professional safety nets in Tambaram, Tamil Nadu. Balcony safety nets, pigeon & bird nets, invisible grills & sports nets. Request a free quote today.",

  keywords: [
    "Safety Nets in Tambaram",
    "Safety Net Installation in Tambaram",
    "Balcony Safety Nets in Tambaram",
    "Pigeon Safety Nets in Tambaram",
    "Bird Protection Nets in Tambaram",
    "Invisible Grills in Tambaram",
    "Invisible Safety Grills in Tambaram",
    "Children's Safety Nets in Tambaram",
    "Balcony Protection Nets in Tambaram",
    "Sports Safety Nets in Tambaram",
    "Safety Nets in Chromepet",
    "Safety Nets in Pallavaram",
    "Safety Nets in Selaiyur",
    "Safety Nets in Perungalathur",
    "Safety Nets in East Tambaram",
    "Safety Nets in West Tambaram",
    "Safety Nets in Chengalpattu",
    "Safety Nets in Chennai"
  ],

  defaultOgImage: "/images/projects/balcony-safety-net-city-view.jpeg",
  logoImage: BUSINESS_PROFILE.logoUrl,

  locale: "en_IN",
  region: LOCATION_CONFIG.regionCode,
  city: LOCATION_CONFIG.city,

  getCanonicalUrl: (path: string = "/") => {
    const cleanPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
    return `${SEO_CONFIG.productionDomain}${cleanPath}`;
  },

  getAbsoluteAssetUrl: (path: string) => {
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${SEO_CONFIG.productionDomain}${cleanPath}`;
  }
} as const;
