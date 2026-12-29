import type { Metadata } from "next";
import { getWorkServices } from "@/lib/content";
import { ClosingCta } from "@/components/layout/closing-cta";
import { ServiceChooser } from "@/components/work/service-chooser";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Choose a service to see the work behind it: UX/UI, graphic design and branding, product design, and Brand + UX/UI.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const services = await getWorkServices();

  return (
    <>
      <section aria-labelledby="work-chooser-title" className="container-site pb-16 pt-10 md:pb-24 md:pt-16">
        <ServiceChooser services={services} />
      </section>
      <ClosingCta />
    </>
  );
}
