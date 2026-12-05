export interface SiteConfiguration {
  name: string; tagline: string; address: string; phone: string; whatsappNumber: string; email: string;
  openingHours: { days: string; hours: string }[]; googleMapsUrl: string; instagramUrl: string;
  facebookUrl: string; youtubeUrl: string; googleBusinessProfileUrl: string; swiggyUrl: string;
  zomatoUrl: string; canonicalUrl: string;
  features: { privateDining: boolean; reservations: boolean; onlineOrdering: boolean; catering: boolean; gifts: boolean; offers: boolean };
  location: { locality: string; region: string; postalCode: string; country: string; latitude: number | null; longitude: number | null };
  cuisine: string[];
  structuredOpeningHours: { days: string[]; opens: string; closes: string }[];
  seo: { indexingApproved: boolean; legalPagesApproved: boolean; structuredDataEnabled: boolean };
  marketing: { ga4MeasurementId: string; ga4Enabled: boolean; metaPixelId: string; metaPixelEnabled: boolean; integrationsApproved: boolean; consentManagementConfigured: boolean };
  buildEnvironment: string;
}
export const site: SiteConfiguration = {
  name: "ROMIX",
  tagline: "HOUSE OF FLAVOURS",
  address: "",
  phone: "",
  whatsappNumber: "",
  email: "",
  openingHours: [] as { days: string; hours: string }[],
  googleMapsUrl: "",
  instagramUrl: "",
  facebookUrl: "",
  youtubeUrl: "",
  googleBusinessProfileUrl: "",
  swiggyUrl: "",
  zomatoUrl: "",
  canonicalUrl: "",
  features: { privateDining: false, reservations: false, onlineOrdering: false, catering: false, gifts: false, offers: false },
  location: { locality: "", region: "", postalCode: "", country: "", latitude: null, longitude: null },
  cuisine: ["Indian", "Chinese"],
  structuredOpeningHours: [],
  seo: { indexingApproved: false, legalPagesApproved: false, structuredDataEnabled: true },
  marketing: { ga4MeasurementId: "", ga4Enabled: false, metaPixelId: "", metaPixelEnabled: false, integrationsApproved: false, consentManagementConfigured: false },
  buildEnvironment: import.meta.env.MODE,
};

export type SiteFeature = keyof typeof site.features;
export const isPublicRelease = import.meta.env.MODE === "release";
const normalizeCanonicalOrigin = (value: string): string => {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) return "";
    return url.origin;
  } catch {
    return "";
  }
};
export const canonicalSiteUrl = normalizeCanonicalOrigin(site.canonicalUrl);
export const publicIndexingEnabled = isPublicRelease && site.seo.indexingApproved && Boolean(canonicalSiteUrl);
export const featureEnabled = (feature: SiteFeature) => {
  if (!isPublicRelease) return true;
  if (!site.features[feature]) return false;
  if (feature === "reservations" || feature === "catering") return Boolean(site.whatsappNumber);
  if (feature === "privateDining") return Boolean(site.whatsappNumber || site.phone || site.email);
  if (feature === "onlineOrdering") return Boolean(site.swiggyUrl || site.zomatoUrl || site.whatsappNumber || site.phone);
  return true;
};
