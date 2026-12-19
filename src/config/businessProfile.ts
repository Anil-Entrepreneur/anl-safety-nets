/**
 * ============================================================================
 * CENTRALIZED BUSINESS PROFILE, SEO & ANALYTICS CONFIGURATION
 * ANL Safety Nets — Tambaram, Tamil Nadu, India
 * ============================================================================
 *
 * Update this single file when your Google Business Profile, verified street
 * address, business hours, Google Search Console verification code, or GA4 ID
 * are finalized. All pages, structured data (JSON-LD), maps, and analytics
 * read from this configuration automatically.
 */

export const BUSINESS_NAME = "ANL Safety Nets";
export const PRIMARY_CITY = "Tambaram";
export const PRIMARY_STATE = "Tamil Nadu";
export const PRIMARY_DISTRICT = "Chengalpattu";
export const COUNTRY = "India";

/**
 * Business Contact Details (Verified)
 */
export const BUSINESS_PHONE = "+91 95773 93999";
export const BUSINESS_PHONE_RAW = "95773 93999";
export const BUSINESS_PHONE_URI = "+919577393999";
export const BUSINESS_EMAIL = "harigosala2013@gmail.com";
export const WHATSAPP_NUMBER = "95773 93999";

/**
 * Physical Address Placeholder
 * Leave `BUSINESS_ADDRESS` empty ("") until your verified street address is ready.
 * When empty, city-level fallback ("Tambaram, Chengalpattu District, Tamil Nadu, India") is used.
 */
export const BUSINESS_ADDRESS: string = "";
export const BUSINESS_POSTAL_CODE: string = "";

/**
 * Google Business Profile & Maps Configuration
 * Leave URLs empty ("") until your Google Business Profile is created and verified.
 */
export const PRIMARY_CATEGORY = "Safety Net & Invisible Grill Installation Service";
export const ADDITIONAL_CATEGORIES = [
  "Balcony Safety Net Installation",
  "Bird & Pigeon Control Service",
  "Sports Netting Installation Service",
  "Invisible Window & Balcony Grills"
] as const;

export const BUSINESS_HOURS: string = ""; // Example when verified: "Mon-Sat 09:00 AM - 08:00 PM"
export const GOOGLE_BUSINESS_PROFILE_URL: string = ""; // Paste verified GBP share URL here when live
export const GOOGLE_MAPS_URL: string =
  "https://www.google.com/maps/search/?api=1&query=Tambaram%2C+Tamil+Nadu%2C+India";
export const GOOGLE_MAPS_EMBED_URL: string = ""; // Paste Google Maps iframe embed src when available

/**
 * Google Search Console & Analytics Configuration
 * Tracking and verification tags activate ONLY when non-empty IDs are provided.
 */
export const GOOGLE_VERIFICATION_CODE: string = ""; // Paste GSC HTML meta verification content value
export const GA4_MEASUREMENT_ID: string = ""; // Example: "G-XXXXXXXXXX"
export const GTM_CONTAINER_ID: string = ""; // Already installed manually in index.html (GTM-TVHVPLTZ); keep empty to avoid duplicate tags

/**
 * Verified Nearby Service Areas
 */
export const SERVICE_AREAS = [
  "Tambaram",
  "East Tambaram",
  "West Tambaram",
  "Selaiyur",
  "Chitlapakkam",
  "Chromepet",
  "Pallavaram",
  "Perungalathur",
  "Mudichur",
  "Vandalur",
  "Chengalpattu",
  "Chennai"
] as const;

/**
 * Brand Assets & Descriptions
 */
export const PRODUCTION_DOMAIN = "https://anlsafetynets.com";
export const LOGO_URL = "/images/anl-safety-nets-logo.png";
export const BUSINESS_DESCRIPTION =
  "ANL Safety Nets provides tailored balcony safety nets, pigeon & bird protection nets, stainless steel invisible grills, children's safety nets, and sports safety nets in Tambaram, Chengalpattu District, Tamil Nadu.";

export const BUSINESS_PHOTOGRAPHS = [
  "/images/projects/balcony-safety-net-city-view.jpeg",
  "/images/projects/invisible-grill-balcony-01.jpeg",
  "/images/projects/invisible-grill-residential-02.jpeg",
  "/images/projects/invisible-grill-sunset-view.jpeg",
  "/images/projects/highrise-safety-net-protection.jpeg",
  "/images/projects/safety-net-balcony-01.jpeg",
  "/images/projects/sports-net-installation.jpeg"
] as const;

export const BUSINESS_PROFILE = {
  businessName: BUSINESS_NAME,
  primaryCity: PRIMARY_CITY,
  primaryState: PRIMARY_STATE,
  primaryDistrict: PRIMARY_DISTRICT,
  country: COUNTRY,
  businessAddress: BUSINESS_ADDRESS,
  businessAddressDisplay: BUSINESS_ADDRESS
    ? BUSINESS_ADDRESS
    : `${PRIMARY_CITY}, ${PRIMARY_DISTRICT} District, ${PRIMARY_STATE}, ${COUNTRY}`,
  postalCode: BUSINESS_POSTAL_CODE,
  phone: BUSINESS_PHONE,
  phoneRaw: BUSINESS_PHONE_RAW,
  phoneUri: BUSINESS_PHONE_URI,
  email: BUSINESS_EMAIL,
  whatsappNumber: WHATSAPP_NUMBER,
  primaryCategory: PRIMARY_CATEGORY,
  additionalCategories: ADDITIONAL_CATEGORIES,
  businessHours: BUSINESS_HOURS,
  googleBusinessProfileUrl: GOOGLE_BUSINESS_PROFILE_URL,
  googleMapsUrl: GOOGLE_MAPS_URL,
  googleMapsEmbedUrl: GOOGLE_MAPS_EMBED_URL,
  googleVerificationCode: GOOGLE_VERIFICATION_CODE,
  ga4MeasurementId: GA4_MEASUREMENT_ID,
  gtmContainerId: GTM_CONTAINER_ID,
  serviceAreas: SERVICE_AREAS,
  productionDomain: PRODUCTION_DOMAIN,
  logoUrl: LOGO_URL,
  description: BUSINESS_DESCRIPTION,
  photographs: BUSINESS_PHOTOGRAPHS
} as const;
