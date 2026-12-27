import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { CursorGlow } from "@/components/CursorGlow";
import { profile } from "@/data/site";

const description =
  "Mohamed Afrath Jazy — IT Administrator in Doha, Qatar. Enterprise infrastructure, Microsoft cloud & identity (SC-300), Windows Server (AZ-802), cybersecurity and digital transformation.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — IT Administrator | Enterprise Infrastructure & Cybersecurity`, template: `%s — ${profile.name}` },
  description,
  keywords: ["Mohamed Afrath Jazy", "IT Administrator", "Doha", "Qatar", "Microsoft Entra ID", "SC-300", "AZ-802", "Windows Server", "ITIL 5", "Cybersecurity", "Enterprise Infrastructure", "Microsoft 365"],
  authors: [{ name: profile.name, url: profile.linkedin }],
  alternates: { canonical: "/" },
  openGraph: { type: "profile", title: profile.name, description, url: "/", siteName: profile.name, images: [{ url: "/og-image.jpg", width: 450, height: 600, alt: profile.name }] },
  twitter: { card: "summary_large_image", title: profile.name, description, images: ["/og-image.jpg"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#09090a" }, { media: "(prefers-color-scheme: light)", color: "#f7f4ee" }],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  address: { "@type": "PostalAddress", addressLocality: "Doha", addressCountry: "QA" },
  sameAs: [profile.linkedin],
  knowsAbout: ["Enterprise IT Infrastructure", "Microsoft Entra ID", "Microsoft 365", "Cybersecurity", "Networking", "IT Service Management"],
  hasCredential: ["Microsoft Certified: Identity and Access Administrator Associate (SC-300)", "Microsoft Certified: Windows Server Administrator Associate (AZ-802)", "ITIL 5 Foundation", "Google IT Support Professional Certificate"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider>
          <a href="#main" className="sr-only z-[200] rounded-lg bg-accent px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
          <Loader />
          <CursorGlow />
          <Navbar />
          <main id="main" className="relative z-[2] overflow-x-clip">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
