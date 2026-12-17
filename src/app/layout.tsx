import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Manrope,
  Mukta,
} from "next/font/google";
import "./globals.css";
import { ScriptProvider } from "@/components/layout/ScriptProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PageTransition } from "@/components/motion/PageTransition";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-mukta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Shree Ganga Helping Hands Foundation",
  title: {
    default: "Shree Ganga Helping Hands Foundation",
    template: "%s — Shree Ganga Helping Hands Foundation",
  },
  description:
    "Shree Ganga Helping Hands Foundation — A little care. A bigger change. Community-led social impact rooted in humanity and sustained care.",
  keywords: [
    "Shree Ganga Helping Hands Foundation",
    "SGHHF",
    "Indian NGO",
    "Uttar Pradesh",
    "Community Care",
    "Volunteer",
    "Donate",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Shree Ganga Helping Hands Foundation",
    statusBarStyle: "default",
  },
  openGraph: {
    title: "Shree Ganga Helping Hands Foundation",
    siteName: "Shree Ganga Helping Hands Foundation",
    description: "A little care. A bigger change.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${mukta.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-paper text-ink relative selection:bg-ochre selection:text-paper"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ochre focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>

        <ScriptProvider>
          <SmoothScrollProvider>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <SiteFooter />
          </SmoothScrollProvider>
        </ScriptProvider>
      </body>
    </html>
  );
}
