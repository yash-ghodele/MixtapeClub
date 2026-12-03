import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MasonryGallery } from "@/components/culture/MasonryGallery";
import type { GalleryMediaDoc } from "@/types/content";

export function GalleryPreview({ items }: { items: GalleryMediaDoc[] }) {
  return (
    <section className="border-t border-[#292929] bg-[#111111] py-14 md:py-32">
      <div className="editorial-container">
        <div className="mb-12 flex flex-col gap-5 border-b border-[#292929] pb-8 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
              05 / THE MOMENTS
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold uppercase tracking-[-0.02em] text-[#F1EEE7] sm:text-4xl md:text-5xl">
              SOME MOMENTS DESERVE AN ENCORE.
            </h2>
          </div>

          <Link
            href="/culture"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F1EEE7] transition-colors hover:text-[#F15B36]"
          >
            <span>EXPLORE THE ARCHIVE</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <MasonryGallery items={items} />
      </div>
    </section>
  );
}
