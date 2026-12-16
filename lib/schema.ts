import type { Certificate } from "@/types";
import {
  certificateIssuerOrgs,
  certificates,
  hardSkills,
  profile,
} from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";

export function schemaIds() {
  const siteUrl = getSiteUrl();
  const siteRoot = siteUrl.toString().replace(/\/$/, "");

  return {
    siteUrl,
    siteRoot,
    personId: `${siteRoot}/#person`,
    websiteId: `${siteRoot}/#website`,
    profilePageId: `${siteRoot}/#profile-page`,
    schoolId: `${siteRoot}/experience/smkn-69-jakarta#school`,
  };
}

/**
 * Satu pembangun untuk entitas kredensial agar `@id` yang sama tidak
 * dideklarasikan dua kali dengan data penerbit yang berbeda.
 */
export function credentialJsonLd(certificate: Certificate) {
  const { siteRoot } = schemaIds();
  const organizations = certificateIssuerOrgs[certificate.slug] ?? [];

  return {
    "@type": "EducationalOccupationalCredential",
    "@id": `${siteRoot}/certificates#${certificate.slug}`,
    name: certificate.title,
    ...(certificate.credential
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "Credential ID",
            value: certificate.credential,
          },
        }
      : {}),
    ...(certificate.verifyUrl ? { url: certificate.verifyUrl } : {}),
    credentialCategory: "certificate",
    ...(organizations.length > 0
      ? {
          recognizedBy: organizations.map((name) => ({
            "@type": "Organization",
            name,
          })),
        }
      : {}),
  };
}

export function personJsonLd(): Record<string, unknown> {
  const { personId, schoolId, siteRoot } = schemaIds();
  const award = certificates.find((certificate) =>
    certificate.title.startsWith("Champion Award"),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: profile.alternateNames,
    url: siteRoot,
    image: {
      "@type": "ImageObject",
      url: `${siteRoot}/profile.webp`,
      width: 160,
      height: 160,
      caption: "Foto profil Haqqi AnnaZili",
    },
    jobTitle: profile.role,
    description: profile.bio,
    sameAs: [profile.github.url, profile.instagram.url],
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
    affiliation: { "@id": schoolId },
    knowsLanguage: ["id"],
    knowsAbout: [...hardSkills, "Next.js", "React"],
    ...(award
      ? { award: `${award.title} — ${award.issuer} (${award.issuedAt})` }
      : {}),
    hasCredential: certificates.map(credentialJsonLd),
  };
}
