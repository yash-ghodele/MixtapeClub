import type { ReactNode } from "react";
import { AnnouncementStrip } from "@/components/layout/AnnouncementStrip";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { getPublishedEvents } from "@/lib/firebase/firestore-public";

export default async function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const events = await getPublishedEvents();
  const featuredUpcoming =
    events.find((e) => e.bookingStatus !== "past") ?? null;

  return (
    <MotionProvider>
      <div
        id="top"
        className="flex min-h-screen flex-col bg-[#15191A] text-[#FFF7EE]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-[4px] focus:bg-[#F6C83B] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:uppercase focus:text-[#15191A]"
        >
          Skip to main content
        </a>
        <AnnouncementStrip featuredEvent={featuredUpcoming} />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
