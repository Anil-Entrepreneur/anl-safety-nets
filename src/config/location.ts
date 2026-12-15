/**
 * Centralized primary location configuration derived from businessProfile.ts.
 */

import {
  PRIMARY_CITY,
  PRIMARY_STATE,
  PRIMARY_DISTRICT,
  COUNTRY,
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  BUSINESS_PROFILE
} from "./businessProfile";

export { PRIMARY_CITY, PRIMARY_STATE, PRIMARY_DISTRICT, COUNTRY };

export const LOCATION_CONFIG = {
  city: PRIMARY_CITY,
  state: PRIMARY_STATE,
  district: PRIMARY_DISTRICT,
  country: COUNTRY,
  regionCode: "IN-TN",

  displayLocation: `${PRIMARY_CITY}, ${PRIMARY_STATE}`,
  addressLine: BUSINESS_ADDRESS || BUSINESS_PROFILE.businessAddressDisplay,

  primaryLocalities: [
    "Tambaram",
    "West Tambaram",
    "East Tambaram",
    "Selaiyur",
    "Chitlapakkam",
    "Chromepet",
    "Pallavaram",
    "Perungalathur",
    "Mudichur",
    "Vandalur",
    "Chengalpattu",
    "Other Chennai Suburb Area"
  ] as const,

  serviceAreasSummary:
    "Tambaram, East & West Tambaram, Selaiyur, Chitlapakkam, Chromepet, Pallavaram, Perungalathur, and nearby Chengalpattu areas",

  googleMapsUrl: GOOGLE_MAPS_URL
} as const;
