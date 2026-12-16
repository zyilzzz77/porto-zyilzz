import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { profile } from "@/data/portfolio";
import { getContentUpdatedAt } from "@/lib/content-meta";
import { pageOpenGraph, pageTwitter } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Kontak & Kolaborasi Proyek",
  description:
    "Hubungi Haqqi AnnaZili melalui email atau WhatsApp untuk kolaborasi proyek web, pertanyaan teknis, dokumentasi kegiatan, atau peluang kerja di Jakarta.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: pageOpenGraph({
    title: "Hubungi Haqqi AnnaZili",
    description:
      "Kontak resmi Haqqi AnnaZili untuk kolaborasi proyek dan pertanyaan teknis.",
    url: "/contact",
  }),
  twitter: pageTwitter({
    title: "Hubungi Haqqi AnnaZili",
    description:
      "Kontak resmi Haqqi AnnaZili untuk kolaborasi proyek dan pertanyaan teknis.",
  }),
};

export default function ContactPage() {
  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: siteUrl.toString(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kontak",
        item: new URL("/contact", siteUrl).toString(),
      },
    ],
  };
  const pageUrl = new URL("/contact", siteUrl).toString();
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "Kontak Haqqi AnnaZili",
    description:
      "Halaman kontak resmi Haqqi AnnaZili untuk kolaborasi proyek, pertanyaan teknis, dan peluang kerja.",
    inLanguage: "id-ID",
    dateModified: getContentUpdatedAt().toISOString(),
    isPartOf: {
      "@id": new URL("/#website", siteUrl).toString(),
    },
    mainEntity: {
      "@id": new URL("/#person", siteUrl).toString(),
    },
  };
  const whatsappUrl = `${profile.whatsapp.url}?text=${encodeURIComponent(
    "Halo Haqqi, saya menemukan portofolio Anda dan ingin berdiskusi.",
  )}`;

  return (
    <section className="section-pad flex min-h-[82vh] items-center pt-36">
      <JsonLd data={[breadcrumbJsonLd, contactPageJsonLd]} />
      <div className="content-wrap">
        <div className="cta-panel" data-scroll-reveal>
          <p className="eyebrow">Kontak</p>
          <h1 className="mt-5 max-w-4xl text-balance text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">
            Kirim pesan,
            <span className="text-[var(--muted)]"> saya akan membalas.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Untuk kolaborasi proyek, pertanyaan teknis, atau tawaran kerja.
            Email merupakan saluran utama, sedangkan WhatsApp digunakan untuk
            keperluan mendesak.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="button button-primary"
            >
              Kirim email <span aria-hidden="true">↗</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-whatsapp"
              aria-label={`Chat WhatsApp ${profile.whatsapp.display}`}
            >
              {/* Public Simple Icons asset is served directly. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://cdn.simpleicons.org/whatsapp/FFFFFF"
                alt=""
                width={19}
                height={19}
              />
              Chat WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-12 grid gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-2">
            <div className="min-w-0">
              <p className="text-sm text-[var(--muted)]">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-block break-all text-base font-semibold hover:text-[var(--accent)] sm:text-lg"
              >
                {profile.email}
              </a>
            </div>
            <div className="min-w-0">
              <p className="text-sm text-[var(--muted)]">WhatsApp</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-base font-semibold hover:text-[var(--accent)] sm:text-lg"
              >
                {profile.whatsapp.display}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2" data-scroll-reveal>
          <article>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Cara menghubungi saya
            </h2>
            <p className="mt-4 leading-8 text-[var(--muted)]">
              Email {profile.email} merupakan saluran utama untuk penawaran
              kerja, permintaan kolaborasi proyek web, dan pertanyaan teknis.
              WhatsApp digunakan untuk keperluan yang membutuhkan balasan cepat.
              Sertakan ringkasan kebutuhan, tenggat, dan tautan referensi agar
              tanggapan dapat disiapkan dengan tepat.
            </p>
          </article>
          <article>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
              Jenis permintaan yang saya terima
            </h2>
            <p className="mt-4 leading-8 text-[var(--muted)]">
              Pengembangan antarmuka dan situs web dengan Next.js serta
              TypeScript, dukungan teknis perangkat dan jaringan di lingkungan
              sekolah, dokumentasi foto kegiatan, serta penyuntingan foto dan
              video di Jakarta. Rincian pekerjaan yang sudah diselesaikan
              tersedia pada{" "}
              <Link
                href="/projects"
                className="font-semibold text-[var(--soft)] hover:text-[var(--text)]"
              >
                halaman proyek
              </Link>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
