import type { WorkService } from "@/content/types";

export function ServiceHeader({ service }: { service: WorkService }) {
  return (
    <header>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="meta text-accent">{service.eyebrow}</p>
          <h1 className="mt-6 text-h1 font-medium">
            {service.titleLines[0]}
            <span className="block text-accent">{service.titleLines[1]}</span>
          </h1>
        </div>
        <p className="max-w-md text-lead text-fg-muted lg:col-span-5 lg:justify-self-end lg:pb-2 lg:text-right">
          {service.lead}
        </p>
      </div>
      <ul
        aria-label="What’s included"
        className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {service.included.map((item) => (
          <li key={item} className="text-sm text-fg-muted">
            {item}
          </li>
        ))}
      </ul>
    </header>
  );
}
