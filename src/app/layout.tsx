import type { Metadata } from "next";
import {
  Big_Shoulders,
  Big_Shoulders_Stencil,
  DM_Mono,
  Instrument_Sans,
} from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  weight: ["600", "800", "900"],
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const bigShouldersStencil = Big_Shoulders_Stencil({
  weight: ["700", "900"],
  subsets: ["latin"],
  variable: "--font-big-shoulders-stencil",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-instrument-sans",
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
    default: "MIXTAPE CLUB — Independent Music & Culture Collective",
    template: "%s | MIXTAPE CLUB",
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: "MIXTAPE CLUB — Play It. Sing It. Feel It.",
    description: SITE_CONFIG.description,
    type: "website",
    siteName: "MIXTAPE CLUB",
    images: [{ url: "/images/diwali-jam/full-house-finale.webp" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${bigShouldersStencil.variable} ${instrumentSans.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#15191A] text-[#FFF7EE] selection:bg-[#F6C83B] selection:text-[#15191A]">
        <MotionProvider>{children}</MotionProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
