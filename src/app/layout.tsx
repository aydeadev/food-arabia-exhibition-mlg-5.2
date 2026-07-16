import type { Metadata } from "next";
import { Inter, Sora, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/site/theme-provider";
import { UIProvider } from "@/components/site/ui-provider";
import { SiteHeader } from "@/components/site/header";
import { SponsorMarquee } from "@/components/site/sponsor-marquee";
import { SiteFooter } from "@/components/site/footer";
import { Modals } from "@/components/site/modals";
import { ScrollUtilities } from "@/components/site/scroll-utilities";
import { ShareButton } from "@/components/site/share-button";
import { IntroScreen } from "@/components/site/intro-screen";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Food Arabia Exhibition — International Food, Beverage, Processing & Packaging",
  description:
    "Food Arabia Exhibition is a premier international trade event connecting manufacturers, suppliers, distributors, buyers, and industry decision-makers across the global food value chain. Register to visit or book a stand.",
  keywords: [
    "Food Arabia",
    "Food Exhibition",
    "B2B Food Trade Show",
    "Food & Beverage Exhibition",
    "Processing & Packaging",
    "MENA Food Expo",
    "International Food Trade Fair",
  ],
  authors: [{ name: "Food Arabia Exhibition" }],
  openGraph: {
    title: "Food Arabia Exhibition",
    description:
      "The international exhibition for food, beverage, processing & packaging industries. Connecting global suppliers, manufacturers, buyers, and decision-makers.",
    siteName: "Food Arabia Exhibition",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Food Arabia Exhibition",
    description:
      "The international exhibition for food, beverage, processing & packaging industries.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${sora.variable} ${ibmPlexArabic.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <UIProvider>
            <IntroScreen />
            <div className="min-h-screen flex flex-col bg-background">
              <ScrollUtilities />
              <ShareButton />
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SponsorMarquee />
              <SiteFooter />
              <Modals />
            </div>
          </UIProvider>
          <Toaster />
          <SonnerToaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
