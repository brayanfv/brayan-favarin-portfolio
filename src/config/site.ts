import type { Locale } from "@/i18n/config";

const fallbackUrl = "http://localhost:3000";

interface SiteConfig {
  authors: readonly { name: string; url: string }[];
  brand: string;
  contact: { email?: string };
  creator: string;
  name: string;
  openGraphImage: { url: string };
  photo: { alt: Record<Locale, string>; enabled: boolean; src: string };
  publisher: string;
  resume: Record<Locale, { enabled: boolean; path: string }>;
  social: { github: string; linkedin: string };
  url: string;
}

function normalizeSiteUrl(value: string): string {
  const normalizedValue = value.trim().replace(/\/+$/, "");

  try {
    return new URL(normalizedValue).toString().replace(/\/$/, "");
  } catch {
    return fallbackUrl;
  }
}

const siteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl,
);

export const siteConfig: SiteConfig = {
  name: "Brayan Favarin",
  brand: "BF.",
  url: siteUrl,
  authors: [{ name: "Brayan Favarin", url: siteUrl }],
  creator: "Brayan Favarin",
  publisher: "Brayan Favarin",
  openGraphImage: { url: "/images/og/portfolio-brayan-favarin.png" },
  photo: {
    enabled: true,
    src: "/images/profile/brayan-favarin.jpeg",
    alt: {
      "pt-BR": "Foto profissional de Brayan Miguel Favarin",
      en: "Professional portrait of Brayan Miguel Favarin",
    },
  },
  social: {
    github: "https://github.com/brayanfv",
    linkedin: "https://br.linkedin.com/in/brayan-favarin",
  },
  contact: { email: "brayanmf1227@gmail.com" },
  resume: {
    "pt-BR": { enabled: true, path: "/documents/brayan-favarin-cv.pdf" },
    en: { enabled: true, path: "/documents/brayan-favarin-cv-en.pdf" },
  },
};
