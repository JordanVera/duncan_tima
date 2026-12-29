import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WorkService } from "@/content/types";
import { MediaFrame } from "@/components/ui/media-frame";

export function SystemClose({
  close,
}: {
  close: NonNullable<WorkService["systemClose"]>;
}) {
  return (
    <section aria-labelledby="system-close-title" className="mt-20 md:mt-28">
      <p className="meta text-accent">{close.eyebrow}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 id="system-close-title" className="text-h2 font-medium lg:col-span-5">
          {close.title}
        </h2>
        <p className="max-w-xl text-lead text-fg-muted lg:col-span-7">{close.body}</p>
      </div>
      <div className="mt-10">
        <MediaFrame
          image={close.image}
          sizes="(min-width: 1408px) 1344px, 94vw"
          rounded="rounded-[1.75rem]"
        />
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {close.swatches.map((swatch) => (
          <li key={swatch.hex} className="overflow-hidden rounded-[1.25rem] border border-line">
            <div className="h-24" style={{ background: swatch.hex }} />
            <div className="px-4 py-3">
              <p className="text-sm font-medium">{swatch.name}</p>
              <p className="meta mt-1 text-fg-subtle">{swatch.hex}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        href={`/projects/${close.caseStudySlug}`}
        className="group mt-8 inline-flex items-center gap-2 text-sm text-fg"
      >
        <span className="border-b border-line-strong pb-0.5 group-hover:border-fg">Read case study</span>
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
      </Link>
    </section>
  );
}
