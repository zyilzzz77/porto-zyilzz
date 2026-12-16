import { getSiteUrl } from "@/lib/site-url";

export const officialWebsite = "https://www.smkn69jkt.sch.id/";
export const officialProfile = "https://www.smkn69jkt.sch.id/profil";
export const sijaProfile =
  "https://www.smkn69jkt.sch.id/sistem-informasi-jaringan-dan-aplikasi";
export const accreditationPage = "https://www.smkn69jkt.sch.id/akreditasi";
export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=-6.2065161,106.9260421";
export const schoolAddress =
  "Jl. KRT. Radjiman Widyodiningrat No. 32, Jatinegara, Cakung, Jakarta Timur 13930";

/**
 * Satu definisi node sekolah dipakai di seluruh halaman agar rujukan
 * `affiliation` dan `about` dapat diselesaikan tanpa node ganda.
 */
export function schoolJsonLd() {
  const siteRoot = getSiteUrl().toString().replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "School"],
    "@id": `${siteRoot}/experience/smkn-69-jakarta#school`,
    name: "SMK Negeri 69 Jakarta",
    alternateName: [
      "SMKN 69 Jakarta",
      "SMK N 69 Jakarta",
      "SMK 69 Jakarta",
      "SMKN 69",
    ],
    url: officialWebsite,
    sameAs: [officialProfile, sijaProfile, accreditationPage, mapsUrl],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NPSN",
      value: "69992321",
    },
    foundingDate: "2019",
    image: `${siteRoot}/school/smkn-69-jakarta-campus.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Jl. KRT. Radjiman Widyodiningrat No. 32, Jatinegara, Cakung",
      addressLocality: "Jakarta Timur",
      addressRegion: "DKI Jakarta",
      postalCode: "13930",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.2065161,
      longitude: 106.9260421,
    },
    hasMap: mapsUrl,
  };
}
