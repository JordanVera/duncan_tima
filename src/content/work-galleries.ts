import type { WorkService, WorkServiceSlug } from "./types";

const opusWebsiteBoard = {
  src: "/images/projects/opus-ortho/opus-website-board.png",
  width: 1672,
  height: 941,
  alt: "Nine OpusOrtho website screens on purple",
  fit: "contain" as const,
};

const opusHome = {
  src: "/images/projects/opus-ortho/opus-home-screen.png",
  width: 530,
  height: 292,
  alt: "OpusOrtho home screen with a book a consultation button",
  fit: "contain" as const,
};

const opusAligners = {
  src: "/images/projects/opus-ortho/opus-aligners-screen.png",
  width: 528,
  height: 272,
  alt: "Clear aligners treatment screen",
  fit: "contain" as const,
};

const opusConsult = {
  src: "/images/projects/opus-ortho/opus-consult-form.png",
  width: 528,
  height: 300,
  alt: "Book a consultation form",
  fit: "contain" as const,
};

const opusPageSystem = {
  src: "/images/projects/opus-ortho/opus-card-mockup.png",
  width: 1672,
  height: 941,
  alt: "Nine further OpusOrtho web pages on a dark background",
  fit: "contain" as const,
};

const opusGuidelines = {
  src: "/images/projects/opus-ortho/opus-brand-guidelines.png",
  width: 1672,
  height: 941,
  alt: "OpusOrtho brand guidelines showing typography, color palette and photography",
  fit: "contain" as const,
};

const opusCards = {
  src: "/images/projects/opus-ortho/opus-business-card-lavender.png",
  width: 1671,
  height: 941,
  alt: "Purple and lilac OpusOrtho business cards",
  fit: "contain" as const,
};

const opusIcons = {
  src: "/images/projects/opus-ortho/opus-icon-grid.png",
  width: 1254,
  height: 1254,
  alt: "Nine fine-line dental icons on purple",
  fit: "contain" as const,
};

const opusStories = {
  src: "/images/projects/opus-ortho/opus-story-cards.png",
  width: 1254,
  height: 1254,
  alt: "Two OpusOrtho social stories on purple",
  fit: "contain" as const,
};

const opusPosters = {
  src: "/images/projects/opus-ortho/opus-three-panel-board.png",
  width: 1672,
  height: 941,
  alt: "Three OpusOrtho posters with smiling portraits",
  fit: "contain" as const,
};

export const workServices: WorkService[] = [
  {
    slug: "ux-ui",
    href: "/projects/ux-ui",
    navLabel: "UX/UI",
    cardTitle: "UX/UI",
    eyebrow: "SERVICE",
    titleLines: ["UX/UI", "design"],
    lead: "Websites and customer journeys that are easy to understand and easy to use.",
    included: [
      "Marketing and flagship websites",
      "Customer journey mapping",
      "Responsive UX/UI systems",
      "Interaction and motion",
    ],
    cardCta: "See 5 pieces",
    cardImage: opusWebsiteBoard,
    layout: "ux",
    pieces: [
      {
        id: "ux-website-screens",
        project: "OpusOrtho",
        label: "Website screens",
        image: opusWebsiteBoard,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "ux-home",
        project: "OpusOrtho",
        label: "Home screen",
        image: opusHome,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "ux-aligners",
        project: "OpusOrtho",
        label: "Clear aligners screen",
        image: opusAligners,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "ux-consult",
        project: "OpusOrtho",
        label: "Consultation request form",
        image: opusConsult,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "ux-page-system",
        project: "OpusOrtho",
        label: "Page system for treatments, visits and booking",
        image: opusPageSystem,
        caseStudySlug: "opus-ortho",
      },
    ],
  },
  {
    slug: "branding",
    href: "/projects/branding",
    navLabel: "Graphic design & branding",
    cardTitle: "Graphic design & branding",
    eyebrow: "SERVICE",
    titleLines: ["Graphic design", "& branding"],
    lead: "Logos, print, signage and campaigns that make a business recognizable everywhere it shows up.",
    included: [
      "Identity and logo systems",
      "Brand strategy and guidelines",
      "Campaign and spatial design",
      "Icons and typography",
    ],
    cardCta: "See 11 pieces",
    cardImage: {
      src: "/images/projects/amplify/amplify-badges.png",
      width: 1536,
      height: 1024,
      alt: "White attendee badge and black speaker badge for Amplify Conference",
      fit: "cover",
    },
    layout: "masonry",
    pieces: [
      {
        id: "brand-snack-stop",
        project: "The Snack Stop",
        label: "Feature wall, Amplify Conference",
        image: {
          src: "/images/projects/amplify/amplify-04.jpg",
          width: 1822,
          height: 1492,
          alt: "Dark feature wall lettered The Snack Stop with orange wire baskets",
          fit: "cover",
        },
        caseStudySlug: "amplify",
        filter: "environments",
      },
      {
        id: "brand-aioko-primary",
        project: "Aioko",
        label: "Primary logo",
        image: {
          src: "/images/projects/aioko/aioko-main-framed.svg",
          width: 944,
          height: 680,
          alt: "Coral line-drawn fox above the Aiwoko Japanese Cuisine wordmark",
          fit: "contain",
        },
        caseStudySlug: "aioko",
        filter: "identity",
      },
      {
        id: "brand-opus-cards",
        project: "OpusOrtho",
        label: "Business cards",
        image: opusCards,
        caseStudySlug: "opus-ortho",
        filter: "print",
      },
      {
        id: "brand-opus-icons",
        project: "OpusOrtho",
        label: "Icon set",
        image: opusIcons,
        caseStudySlug: "opus-ortho",
        filter: "identity",
      },
      {
        id: "brand-amplify-badges",
        project: "Amplify Conference",
        label: "Attendee and speaker badges",
        image: {
          src: "/images/projects/amplify/amplify-badges.png",
          width: 1536,
          height: 1024,
          alt: "White attendee badge and black speaker badge",
          fit: "cover",
        },
        caseStudySlug: "amplify",
        filter: "print",
      },
      {
        id: "brand-opus-posters",
        project: "OpusOrtho",
        label: "Campaign posters",
        image: opusPosters,
        caseStudySlug: "opus-ortho",
        filter: "print",
      },
      {
        id: "brand-amplify-portal",
        project: "Amplify Conference",
        label: "Illuminated entry portal and column wrap",
        image: {
          src: "/images/projects/amplify/amplify-10.jpg",
          width: 3443,
          height: 2279,
          alt: "Glowing orange doorway lettered Amplify beside a wrapped column",
          fit: "cover",
        },
        caseStudySlug: "amplify",
        filter: "environments",
      },
      {
        id: "brand-aioko-horizontal",
        project: "Aioko",
        label: "Horizontal logo",
        image: {
          src: "/images/projects/aioko/aioko-sec-framed.svg",
          width: 882,
          height: 600,
          alt: "Coral fox beside stacked Aiwoko lettering",
          fit: "contain",
        },
        caseStudySlug: "aioko",
        filter: "identity",
      },
      {
        id: "brand-amplify-letters",
        project: "Amplify Conference",
        label: "Freestanding lobby letters",
        image: {
          src: "/images/projects/amplify/amplify-01.jpg",
          width: 2228,
          height: 1344,
          alt: "Black and orange pillars spelling Amplify",
          fit: "cover",
        },
        caseStudySlug: "amplify",
        filter: "environments",
      },
      {
        id: "brand-amplify-auditorium",
        project: "Amplify Conference",
        label: "Auditorium stage screens",
        image: {
          src: "/images/projects/amplify/amplify-15.jpg",
          width: 3493,
          height: 2287,
          alt: "Auditorium with Amplify graphics on LED screens",
          fit: "cover",
        },
        caseStudySlug: "amplify",
        filter: "environments",
      },
      {
        id: "brand-opus-stories",
        project: "OpusOrtho",
        label: "Social story templates",
        image: opusStories,
        caseStudySlug: "opus-ortho",
        filter: "print",
      },
    ],
    systemClose: {
      eyebrow: "ONE SYSTEM UP CLOSE",
      title: "OpusOrtho",
      body: "A radial smile emblem, three purples and thin editorial type carry one identity across print, screen, and clinic.",
      image: opusGuidelines,
      swatches: [
        { name: "Deep plum", hex: "#745E96" },
        { name: "Muted lavender", hex: "#9279BA" },
        { name: "Soft lilac", hex: "#D1C1F2" },
      ],
      caseStudySlug: "opus-ortho",
    },
  },
  {
    slug: "product-design",
    href: "/projects/product-design",
    navLabel: "Product design",
    cardTitle: "Product design",
    eyebrow: "SERVICE",
    titleLines: ["Product", "design"],
    lead: "Workflows, prototypes and interface systems for complex digital products.",
    included: [
      "Product discovery and audits",
      "Workflow and task design",
      "Interactive prototypes",
      "Scalable design systems",
    ],
    cardCta: "See what’s included",
    cardVisual: "product-diagram",
    layout: "placeholders",
    pieces: [],
    placeholders: [
      {
        title: "Lead product case study",
        body: "Space for your strongest product: the problem, the workflow and the final screens.",
        size: "lead",
      },
      {
        title: "Workflow or journey map",
        body: "How the task worked before and after.",
        size: "tile",
      },
      {
        title: "Prototype",
        body: "Key screens or a short recording.",
        size: "tile",
      },
      {
        title: "Design system",
        body: "Components and states.",
        size: "tile",
      },
    ],
  },
  {
    slug: "brand-and-ux",
    href: "/projects/brand-and-ux",
    navLabel: "Brand + UX/UI",
    cardTitle: "Brand + UX/UI",
    eyebrow: "COMBINED SERVICE",
    titleLines: ["Brand", "+ UX/UI"],
    lead: "One team for the identity and the website, so the two feel like the same business.",
    included: [
      "Brand identity",
      "Website UX/UI",
      "Shared design system",
      "Launch assets",
    ],
    cardCta: "See a complete project",
    cardImage: opusGuidelines,
    layout: "sequence",
    pieces: [
      {
        id: "combo-guidelines",
        project: "OpusOrtho",
        label: "1. The brand: guidelines",
        image: opusGuidelines,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "combo-cards",
        project: "OpusOrtho",
        label: "2. In print: business cards",
        image: opusCards,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "combo-home",
        project: "OpusOrtho",
        label: "3. On screen: home page",
        image: opusHome,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "combo-website",
        project: "OpusOrtho",
        label: "4. The full website",
        image: opusWebsiteBoard,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "combo-icons",
        project: "OpusOrtho",
        label: "5. Shared icon set",
        image: opusIcons,
        caseStudySlug: "opus-ortho",
      },
      {
        id: "combo-stories",
        project: "OpusOrtho",
        label: "6. Social stories",
        image: opusStories,
        caseStudySlug: "opus-ortho",
      },
    ],
  },
];

export const workServiceSlugs = workServices.map((service) => service.slug);

export function getWorkServiceBySlug(slug: string): WorkService | undefined {
  return workServices.find((service) => service.slug === slug);
}

export function otherWorkServices(slug: WorkServiceSlug): WorkService[] {
  return workServices.filter((service) => service.slug !== slug);
}

export const brandingFilters = [
  { id: "all", label: "All" },
  { id: "identity", label: "Identity" },
  { id: "print", label: "Print & campaign" },
  { id: "environments", label: "Environments" },
] as const;

export type BrandingFilterId = (typeof brandingFilters)[number]["id"];
