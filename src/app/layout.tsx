import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { CleanTrackingParams } from "@/components/CleanTrackingParams";
import { PrimaryNav } from "@/components/PrimaryNav";
import { ScrollToTop } from "@/components/ScrollToTop";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import {
  getSiteUrl,
  siteSettings,
} from "@/content/site-settings";
import { themeBootstrapScript } from "@/systems/theme";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: siteSettings.title,
    template: siteSettings.titleTemplate,
  },
  description: siteSettings.description,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title: siteSettings.title,
    description: siteSettings.socialDescription,
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteSettings.title,
    description: siteSettings.socialDescription,
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <PrimaryNav />
        <ScrollToTop />
        <CleanTrackingParams />
        {children}
      </body>
    </html>
  );
}
