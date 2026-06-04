import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/layout/PageLoader";
import { NoiseTexture } from "@/components/effects/NoiseTexture";
import { HorizonBackground } from "@/components/effects/HorizonBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-editorial",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const SITE_URL = "https://ali-nasser-portfolio-seven.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} — ${profile.roles.join(" · ")}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.about.lead,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  keywords: [
    "Ali Nasser", "AI Engineer", "Software Developer",
    "Cloud Computing", "Machine Learning", "Portfolio",
    "Cairo", "Egypt", "Computer Science", "Next.js",
  ],
  openGraph: {
    type: "website", url: SITE_URL,
    title: `${profile.name} — ${profile.roles.join(" · ")}`,
    description: profile.about.lead,
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.roles.join(" · ")}`,
    description: profile.about.lead,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#E9E7E2",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, spaceGrotesk.variable, syne.variable)}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
        <Providers>
          {/* ── Fixed background ── */}
          <div aria-hidden className="fixed inset-0 z-0" style={{ background: "#e9e7e2" }} />

          {/* ── Horizon atmospheric field ── */}
          <HorizonBackground />

          {/* ── Grain texture ── */}
          <NoiseTexture />


          {/* ── Intro preloader ── */}
          <PageLoader />

          {/* ── App shell ── */}
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <ScrollRail />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
