import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MasonryGallery } from "@/components/culture/MasonryGallery";
import { Reveal } from "@/components/ui/Reveal";
import type { GalleryMediaDoc } from "@/types/content";

export function GalleryPreview({ items }: { items: GalleryMediaDoc[] }) {
  return (
    <section className="border-t border-[#2A2A27] bg-[#0B0B0A] py-16 md:py-28">
      <div className="editorial-container">
        <Reveal className="mb-10 flex flex-col gap-5 border-b border-[#2A2A27] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F15B36]">
              05 / THE MOMENTS · CONTACT SHEET ({String(items.length).padStart(2, "0")})
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.025em] text-[#F2EDE2] sm:text-4xl md:text-5xl">
              SOME MOMENTS DESERVE AN ENCORE.
            </h2>
          </div>

          <Link
            href="/culture"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F2EDE2] transition-colors hover:text-[#F15B36]"
          >
            <span>OPEN FULL ARCHIVE</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <MasonryGallery items={items} />
      </div>
    </section>
  );
}
