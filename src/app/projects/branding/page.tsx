import type { Metadata } from "next";
import { getWorkService } from "@/lib/content";
import { ServiceGalleryPage, serviceMetadata } from "@/components/work/service-gallery-page";

export async function generateMetadata(): Promise<Metadata> {
  const service = await getWorkService("branding");
  return service ? serviceMetadata(service) : {};
}

export default function BrandingPage() {
  return <ServiceGalleryPage slug="branding" />;
}
