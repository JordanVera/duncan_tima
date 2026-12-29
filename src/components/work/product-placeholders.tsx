import type { ProductPlaceholder } from "@/content/types";
import { cn } from "@/lib/cn";

export function ProductPlaceholders({ items }: { items: ProductPlaceholder[] }) {
  const [lead, ...rest] = items;
  return (
    <div className="mt-12 flex flex-col gap-5">
      {lead && <PlaceholderCard item={lead} className="min-h-[22rem] md:min-h-[28rem]" />}
      <div className="grid gap-5 md:grid-cols-3">
        {rest.map((item) => (
          <PlaceholderCard key={item.title} item={item} className="min-h-[14rem]" />
        ))}
      </div>
    </div>
  );
}

function PlaceholderCard({
  item,
  className,
}: {
  item: ProductPlaceholder;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col justify-end rounded-[1.75rem] border border-dashed border-line-strong bg-surface-1/40 p-6 md:p-8",
        className,
      )}
    >
      <h2 className="text-xl font-medium">{item.title}</h2>
      <p className="mt-2 max-w-md text-sm text-fg-muted">{item.body}</p>
    </div>
  );
}
