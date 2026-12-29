import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WorkService } from "@/content/types";

export function ExploreServices({ services }: { services: WorkService[] }) {
  return (
    <section aria-labelledby="explore-services-title" className="mt-20 md:mt-28">
      <h2 id="explore-services-title" className="text-h2 font-medium">
        Explore another service
      </h2>
      <ul className="mt-8 border-t border-line">
        {services.map((service) => (
          <li key={service.slug} className="border-b border-line">
            <Link
              href={service.href}
              className="group flex min-h-16 items-center justify-between gap-4 py-5 text-lg text-fg"
            >
              <span>{service.navLabel}</span>
              <ArrowRight
                className="size-5 text-fg-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg"
                strokeWidth={1.75}
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
