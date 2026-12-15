/**
 * Central business configuration for ANL Safety Nets
 * Consumes centralized fields from businessProfile.ts and location.ts
 */

import { BUSINESS_PROFILE } from "./businessProfile";
import { LOCATION_CONFIG } from "./location";

export const BUSINESS_CONFIG = {
  name: BUSINESS_PROFILE.businessName,
  shortName: BUSINESS_PROFILE.businessName,
  tagline: `Safety Nets and Invisible Grills in ${LOCATION_CONFIG.displayLocation}`,
  siteUrl: BUSINESS_PROFILE.productionDomain,

  // Contact details
  phone: BUSINESS_PROFILE.phoneRaw,
  displayPhone: BUSINESS_PROFILE.phone,
  internationalPhone: BUSINESS_PROFILE.phoneUri,
  whatsappNumber: BUSINESS_PROFILE.whatsappNumber,
  whatsappInternational: BUSINESS_PROFILE.phoneUri,
  email: BUSINESS_PROFILE.email,

  // Location & Service Area
  city: LOCATION_CONFIG.city,
  state: LOCATION_CONFIG.state,
  district: LOCATION_CONFIG.district,
  country: LOCATION_CONFIG.country,
  displayLocation: LOCATION_CONFIG.displayLocation,
  addressLine: LOCATION_CONFIG.addressLine,
  hasVerifiedStreetAddress: Boolean(BUSINESS_PROFILE.businessAddress),
  googleMapsUrl: BUSINESS_PROFILE.googleMapsUrl,
  googleMapsEmbedUrl: BUSINESS_PROFILE.googleMapsEmbedUrl,
  googleBusinessProfileUrl: BUSINESS_PROFILE.googleBusinessProfileUrl,
  businessHours: BUSINESS_PROFILE.businessHours,
  primaryLocalities: LOCATION_CONFIG.primaryLocalities,
  serviceAreasDescription: LOCATION_CONFIG.serviceAreasSummary,

  // Direct Action URLs
  callUrl: `tel:${BUSINESS_PROFILE.phoneUri}`,
  emailUrl: `mailto:${BUSINESS_PROFILE.email}?subject=Installation%20Enquiry%20-%20ANL%20Safety%20Nets%20Tambaram`,
  whatsappDefaultUrl: `https://wa.me/919577393999?text=${encodeURIComponent(
    `Hello ANL Safety Nets, I am interested in your safety net or invisible grill installation services in ${LOCATION_CONFIG.displayLocation}. Please share the details and quotation.`
  )}`,
  getWhatsAppMessageUrl: (message: string) =>
    `https://wa.me/919577393999?text=${encodeURIComponent(message)}`,
  getWhatsAppQuoteUrl: (details: {
    name: string;
    phone: string;
    email?: string;
    serviceType: string;
    locality?: string;
    message?: string;
  }) => {
    const text =
      `*New Quote Request - ANL Safety Nets (${LOCATION_CONFIG.city})*%0a%0a` +
      `*Name:* ${encodeURIComponent(details.name)}%0a` +
      `*Phone:* ${encodeURIComponent(details.phone)}%0a` +
      `*Service Required:* ${encodeURIComponent(details.serviceType)}%0a` +
      `*Locality / Area:* ${encodeURIComponent(details.locality || LOCATION_CONFIG.displayLocation)}%0a` +
      (details.email ? `*Email:* ${encodeURIComponent(details.email)}%0a` : "") +
      (details.message ? `*Notes:* ${encodeURIComponent(details.message)}` : "");
    return `https://wa.me/919577393999?text=${text}`;
  },

  // Key categories
  categories: [
    "Balcony Safety Nets",
    "Bird & Pigeon Protection Nets",
    "Invisible Grills",
    "Sports Nets",
    "Children Safety Nets",
    "Balcony Protection Solutions"
  ]
} as const;
