export const analytics = {
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  googleAdsConversionId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  enabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true",
} as const;

export const trackableEvents = {
  consultationSubmit: "consultation_request",
  phoneClick: "phone_click",
  emailClick: "email_click",
  directionsClick: "directions_click",
  pricingExpand: "pricing_expand",
  calculatorComplete: "calculator_complete",
} as const;