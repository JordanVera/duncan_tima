import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WorkService } from "@/content/types";
import { ProductDiagram } from "@/components/work/product-diagram";
import { cn } from "@/lib/cn";

export function ServiceChooser({
  services,
  headingId = "work-chooser-title",
  showIntro = true,
}: {
  services: WorkService[];
  headingId?: string;
  showIntro?: boolean;
}) {
  const featured = services.filter((service) => service.slug !== "brand-and-ux");
  const combined = services.find((service) => service.slug === "brand-and-ux");

  return (
    <div>
      {showIntro && (
        <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="meta text-accent">ABCD SERVICES</p>
            <h1 id={headingId} className="mt-6 text-h1 font-medium">
              What do you
              <span className="block">need designed?</span>
            </h1>
          </div>
          <p className="max-w-sm text-lead text-fg-muted lg:col-span-5 lg:justify-self-end lg:pb-2 lg:text-right">
            Choose a service to see the work behind it.
          </p>
        </header>
      )}

      <ul className={cn("grid gap-5 md:grid-cols-3", showIntro ? "mt-12 md:mt-16" : "mt-10")}>
        {featured.map((service) => (
          <li key={service.slug}>
            <ServiceCard service={service} />
          </li>
        ))}
      </ul>

      {combined && (
        <div className="mt-5">
          <ServiceCard service={combined} wide />
        </div>
      )}
    </div>
  );
}

function ServiceCard({ service, wide = false }: { service: WorkService; wide?: boolean }) {
  return (
    <Link
      href={service.href}
      className={cn(
        "group flex h-full overflow-hidden rounded-[1.75rem] border border-line bg-surface-1 transition-colors hover:border-line-strong",
        wide ? "flex-col md:flex-row" : "flex-col",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-media",
          wide ? "aspect-[16/10] md:aspect-auto md:min-h-[16rem] md:w-[58%]" : "aspect-[16/10]",
        )}
      >
        {service.cardVisual === "product-diagram" ? (
          <ProductDiagram className="absolute inset-0" />
        ) : service.cardImage ? (
          <Image
            src={service.cardImage.src}
            alt=""
            fill
            sizes={wide ? "(min-width: 768px) 50vw, 94vw" : "(min-width: 768px) 30vw, 94vw"}
            unoptimized={service.cardImage.src.endsWith(".svg")}
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-7", wide && "md:justify-center md:p-10")}>
        <h2 className={cn("font-medium tracking-[-0.04em]", wide ? "text-h2" : "text-[1.75rem] leading-none")}>
          {service.cardTitle}
        </h2>
        <p className="mt-3 max-w-md text-fg-muted">{service.lead}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm text-accent">
          {service.cardCta}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
        </span>
      </div>
    </Link>
  );
}
