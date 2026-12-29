import { notFound } from "next/navigation";
import { getOtherWorkServices, getWorkService } from "@/lib/content";
import { ExploreServices } from "@/components/work/explore-services";
import { ProductPlaceholders } from "@/components/work/product-placeholders";
import { ServiceHeader } from "@/components/work/service-header";
import { SystemClose } from "@/components/work/system-close";
import { WorkGallery } from "@/components/work/work-gallery";
import type { WorkServiceSlug } from "@/content/types";

export async function ServiceGalleryPage({ slug }: { slug: WorkServiceSlug }) {
  const service = await getWorkService(slug);
  if (!service) notFound();
  const others = await getOtherWorkServices(slug);

  return (
    <div className="container-site pb-section pt-10 md:pt-16">
      <ServiceHeader service={service} />
      {service.layout === "placeholders" && service.placeholders ? (
        <ProductPlaceholders items={service.placeholders} />
      ) : (
        <WorkGallery service={service} />
      )}
      {service.systemClose && <SystemClose close={service.systemClose} />}
      <ExploreServices services={others} />
    </div>
  );
}

export function serviceMetadata(service: { navLabel: string; lead: string; href: string }) {
  return {
    title: service.navLabel,
    description: service.lead,
    alternates: { canonical: service.href },
  };
}
