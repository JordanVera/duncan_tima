/**
 * Content access layer. Pages and components only call these functions,
 * so swapping local data for a CMS only changes the bodies below.
 */
import { about } from '@/content/about';
import { projects } from '@/content/projects';
import { services, servicesIntro, toolkit } from '@/content/services';
import { testimonials } from '@/content/testimonials';
import {
  getWorkServiceBySlug,
  otherWorkServices,
  workServices,
} from '@/content/work-galleries';
import type { CaseStudyBlock, Project, WorkService, WorkServiceSlug } from '@/content/types';

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectSlugs(): Promise<string[]> {
  return projects.map((p) => p.slug);
}

export async function getProject(slug: string): Promise<Project | null> {
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getNextProject(slug: string): Promise<Project> {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

export async function getServices() {
  return { intro: servicesIntro, items: services, toolkit };
}

export async function getWorkServices(): Promise<WorkService[]> {
  return workServices;
}

export async function getWorkService(slug: string): Promise<WorkService | null> {
  return getWorkServiceBySlug(slug) ?? null;
}

export async function getOtherWorkServices(slug: WorkServiceSlug): Promise<WorkService[]> {
  return otherWorkServices(slug);
}

export async function getAbout() {
  return about;
}

export async function getTestimonials() {
  return testimonials;
}

export type SectionLink = { id: string; label: string };

export function getSectionIndex(blocks: CaseStudyBlock[]): SectionLink[] {
  return blocks.flatMap((b) =>
    b.type === 'sectionHeading' ? [{ id: b.id, label: b.eyebrow }] : [],
  );
}

export function formatDate(iso: string, style: 'long' | 'year' = 'long') {
  const date = new Date(`${iso}T12:00:00Z`);
  if (style === 'year') return String(date.getUTCFullYear());
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
