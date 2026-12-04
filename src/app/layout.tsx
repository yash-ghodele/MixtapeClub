import type { Metadata } from "next";
import { Anton, DM_Mono, Inter, Space_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "MIXTAPE CLUB® — Independent Music & Culture Collective",
    template: "%s | MIXTAPE CLUB®",
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: "MIXTAPE CLUB® — We Don't Just Play Music. We Create Moments.",
    description: SITE_CONFIG.description,
    type: "website",
    siteName: "MIXTAPE CLUB®",
    images: [{ url: "/images/hero-concert.webp" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${inter.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0B0A] text-[#F2EDE2] selection:bg-[#F15B36] selection:text-[#0B0B0A]">
        <MotionProvider>{children}</MotionProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
