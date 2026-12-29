import type { Metadata } from "next";
import { getWorkService } from "@/lib/content";
import { ServiceGalleryPage, serviceMetadata } from "@/components/work/service-gallery-page";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getWorkService("brand-and-ux");
  return service ? serviceMetadata(service) : {};
}

export default function BrandAndUxPage() {
  return <ServiceGalleryPage slug="brand-and-ux" />;
}
