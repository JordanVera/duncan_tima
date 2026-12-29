import type { Metadata } from "next";
import { getWorkService } from "@/lib/content";
import { ServiceGalleryPage, serviceMetadata } from "@/components/work/service-gallery-page";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getWorkService("product-design");
  return service ? serviceMetadata(service) : {};
}

export default function ProductDesignPage() {
  return <ServiceGalleryPage slug="product-design" />;
}
