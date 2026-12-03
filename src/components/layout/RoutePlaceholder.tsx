import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface RoutePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  sprintNote?: string;
}

export function RoutePlaceholder({
  eyebrow,
  title,
  description,
  sprintNote = "Full experience rolling out in Sprint 2.",
}: RoutePlaceholderProps) {
  return (
    <section className="py-24 md:py-36">
      <div className="editorial-container">
        <div className="max-w-3xl border-l-2 border-[#F15B36] pl-6">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F15B36]">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-[-0.02em] text-[#F1EEE7] sm:text-6xl md:text-7xl">
            {title}
          </h1>
          <p className="mt-6 font-sans text-base leading-relaxed text-[#F1EEE7]/80 sm:text-lg">
            {description}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-[#8C8982]">
            {sprintNote}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="secondary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              BACK TO HOME
            </Button>
            <Button
              href="https://instagram.com/mixtapeclub.live"
              external
            >
              FOLLOW @MIXTAPECLUB.LIVE
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
