import { Footer } from "@/components/footer";
import { MotionProvider } from "@/components/motion-provider";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getLocale } from "@/content";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Mono is decorative (typing line, email): not preloaded, so it never competes with the main font.
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });

const { content: t, dir, htmlLang, ogLocale } = getLocale();
const canonical = `${SITE.url}/`;
const ogImage = { url: `${SITE.url}/og.png`, width: 1200, height: 630, alt: t.meta.title };

export const metadata: Metadata = {
  metadataBase: new URL(canonical),
  title: t.meta.title,
  description: t.meta.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.social.linkedin }],
  creator: SITE.name,
  keywords: ["Mobile developer", "iOS developer", "Swift", "SwiftUI", "Flutter developer", "Riyadh", "Saudi Arabia", "App Store", "Google Play"],
  alternates: { canonical },
  openGraph: {
    type: "website",
    url: canonical,
    siteName: SITE.name,
    title: t.meta.title,
    description: t.meta.description,
    locale: ogLocale,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: t.meta.title,
    description: t.meta.description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: "#0b0b0c",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Mobile Application Developer",
  url: canonical,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
  sameAs: [SITE.social.linkedin, SITE.social.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Ibb University" },
  knowsAbout: ["iOS development", "Swift", "SwiftUI", "Flutter", "Dart", "Android development"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={htmlLang} dir={dir} data-scroll-behavior="smooth" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <body className={cn("min-h-dvh bg-background font-sans antialiased", geist.variable, geistMono.variable)}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          {t.nav.skip}
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <MotionProvider>
            <TooltipProvider delayDuration={0}>
              <div className="mx-auto max-w-5xl px-5 sm:px-8">
                <main id="content">{children}</main>
                <Footer t={t.footer} />
              </div>
              <Navbar t={t.nav} />
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
