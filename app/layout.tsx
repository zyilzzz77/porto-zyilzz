import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { AmbientSky } from "@/components/ui/ambient-sky";
import { RouteTransition } from "@/components/ui/route-transition";
import { personJsonLd, schemaIds } from "@/lib/schema";
import { schoolJsonLd } from "@/lib/school";
import { ogImage, siteName } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

const themeInitializationScript = `
  (() => {
    const storageKey = "haqqi-portfolio-theme";
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";

    try {
      const savedTheme = window.localStorage.getItem(storageKey);
      document.documentElement.dataset.theme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : systemTheme;
    } catch {
      document.documentElement.dataset.theme = systemTheme;
    }
  })();
`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0b" },
    { media: "(prefers-color-scheme: light)", color: "#faf7f0" },
  ],
  colorScheme: "dark light",
};

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: siteUrl,
    title: {
      default:
        "Haqqi AnnaZili | IT Support & Web Developer di Jakarta",
      template: "%s | Haqqi AnnaZili",
    },
    description:
      "Portofolio Haqqi AnnaZili, siswa SIJA SMKN 69 Jakarta yang bergerak di IT support dan pengembangan web.",
    applicationName: "Haqqi AnnaZili Portfolio",
    authors: [{ name: "Haqqi AnnaZili", url: new URL("/", siteUrl) }],
    creator: "Haqqi AnnaZili",
    publisher: "Haqqi AnnaZili",
    category: "technology",
    alternates: {
      types: {
        "text/plain": "/llms.txt",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION
        ? { google: process.env.GOOGLE_SITE_VERIFICATION }
        : {}),
      ...(process.env.BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
        : {}),
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      title: "Haqqi AnnaZili | IT Support & Web Developer di Jakarta",
      description:
        "IT support dan pengembang web di Jakarta yang menangani perangkat serta jaringan, sekaligus membangun produk web berbasis Next.js dan TypeScript.",
      type: "website",
      locale: "id_ID",
      url: siteUrl,
      siteName,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: "Haqqi AnnaZili | IT Support & Web Developer di Jakarta",
      description:
        "IT support dan pengembang web di Jakarta yang menangani perangkat serta jaringan, sekaligus membangun produk web berbasis Next.js dan TypeScript.",
      images: [ogImage.url],
    },
    other: {
      "geo.region": "ID-JK",
      "geo.placename": "Jakarta",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { siteRoot, personId, websiteId } = schemaIds();
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteRoot,
    name: "Haqqi AnnaZili Portfolio",
    alternateName: ["Portofolio Haqqi AnnaZili"],
    description:
      "Portofolio pribadi Haqqi AnnaZili tentang pengembangan web, AI, proyek, sertifikat, dan perjalanan di SMKN 69 Jakarta.",
    inLanguage: "id-ID",
    copyrightHolder: { "@id": personId },
    publisher: { "@id": personId },
    about: { "@id": personId },
  };
  // Node sekolah dipakai bersama agar rujukan `affiliation` pada Person
  // selalu dapat diselesaikan di setiap halaman.
  const school = schoolJsonLd();

  return (
    <html
      lang="id"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="preconnect"
          href="https://cdn.simpleicons.org"
          crossOrigin=""
        />
        <Script id="theme-initialization" strategy="beforeInteractive">
          {themeInitializationScript}
        </Script>
        <JsonLd data={[personJsonLd(), websiteJsonLd, school]} />
        <AmbientSky />
        <div className="site-shell">
          <SiteHeader />
          <RouteTransition>
            <main>{children}</main>
            <SiteFooter />
          </RouteTransition>
        </div>
      </body>
    </html>
  );
}
