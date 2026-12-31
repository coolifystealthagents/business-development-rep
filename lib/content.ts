import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { december29BlogPosts } from './december29BlogPosts';
import { december30BlogPosts } from './december30BlogPosts';
import { december18BlogPosts } from './december18BlogPosts';
import { november12BlogPosts } from './november12BlogPosts';
import { november21BlogPosts } from './november21BlogPosts';
import { november22BlogPosts } from './november22BlogPosts';
import { november23BlogPosts } from './november23BlogPosts';
import { november24BlogPosts } from './november24BlogPosts';
import { november20BlogPosts } from './november20BlogPosts';
import { november19BlogPosts } from './november19BlogPosts';
import { november18BlogPosts } from './november18BlogPosts';
import { november17BlogPosts } from './november17BlogPosts';
import { november16BlogPosts } from './november16BlogPosts';
import { november11BlogPosts } from './november11-blog';
import { november12ResearchPosts } from './november12ResearchPosts';
import { november21ResearchPosts } from './november21ResearchPosts';
import { november22ResearchPosts } from './november22ResearchPosts';
import { november23ResearchPosts } from './november23ResearchPosts';
import { november24ResearchPosts } from './november24ResearchPosts';
import { november20ResearchPosts } from './november20ResearchPosts';
import { november19ResearchPosts } from './november19ResearchPosts';
import { november18ResearchPosts } from './november18ResearchPosts';
import { november17ResearchPosts } from './november17ResearchPosts';
import { november16ResearchPosts } from './november16ResearchPosts';
import { november11ResearchPosts } from './november11-research';
import { november10BlogPosts } from './november10-blog';
import { november10ResearchPosts } from './november10-research';
import { november09BlogPosts } from './november09-blog';
import { november09ResearchPosts } from './november09-research';
import { november08BlogPosts } from './november08-blog';
import { november08ResearchPosts } from './november08-research';
import { november07BlogPosts } from './november07-blog';
import { november07ResearchPosts } from './november07-research';
import { november06BlogPosts } from './november06-blog';
import { november06ResearchPosts } from './november06-research';
import { november05BlogPosts } from './november05-blog';
import { november05ResearchPosts } from './november05-research';
import { november04BlogPosts } from './november04-blog';
import { november04ResearchPosts } from './november04-research';
import { november03BlogPosts } from './november03-blog';
import { november03ResearchPosts } from './november03-research';
import { november02BlogPosts } from './november02-blog';
import { november01BlogPosts } from './november01-blog';
import { november02ResearchPosts } from './november02-research';
import { november01ResearchPosts } from './november01-research';
import { october12BlogPosts } from './october12BlogPosts';
import { october12ResearchPosts } from './october12ResearchPosts';
import { october13BlogPosts } from './october13BlogPosts';
import { october13ResearchPosts } from './october13ResearchPosts';
import { october22BlogBatch, october22ResearchBatch } from './october22Batch';
import { october26BlogBatch } from './october26Blog';
import { october27BlogBatch } from './october27Blog';
import { october28BlogBatch } from './october28Blog';
import { october26ResearchBatch } from './october26Research';
import { october27ResearchBatch } from './october27Research';
import { october28ResearchBatch } from './october28Research';
import { october25BlogBatch } from './october25Blog';
import { october25ResearchBatch } from './october25Research';

export const blogPosts: BlogPost[] = [
  ...december30BlogPosts,
  ...december29BlogPosts,
  ...december18BlogPosts,
  ...november12BlogPosts,
  ...november21BlogPosts,
  ...november24BlogPosts,
  ...november23BlogPosts,
  ...november22BlogPosts,
  ...november19BlogPosts,
  ...november18BlogPosts,
  ...november17BlogPosts,
  ...november16BlogPosts,
  ...november11BlogPosts,
  ...november10BlogPosts,
  ...november09BlogPosts,
  ...november08BlogPosts,
  ...november07BlogPosts,
  ...november06BlogPosts,
  ...november05BlogPosts,
  ...november04BlogPosts,
  ...november03BlogPosts,
  ...november02BlogPosts,
  ...november01BlogPosts,
  ...october28BlogBatch,
  ...october27BlogBatch,
  ...october26BlogBatch,
  ...october25BlogBatch,
  ...october22BlogBatch
];
blogPosts.push(...october13BlogPosts);
blogPosts.push(...october12BlogPosts);

export const researchPosts: ResearchPost[] = [
  ...november12ResearchPosts,
  ...november21ResearchPosts,
  ...november24ResearchPosts,
  ...november23ResearchPosts,
  ...november22ResearchPosts,
  ...november19ResearchPosts,
  ...november18ResearchPosts,
  ...november17ResearchPosts,
  ...november16ResearchPosts,
  ...november11ResearchPosts,
  ...november10ResearchPosts,
  ...november09ResearchPosts,
  ...november08ResearchPosts,
  ...november07ResearchPosts,
  ...november06ResearchPosts,
  ...november05ResearchPosts,
  ...november04ResearchPosts,
  ...november03ResearchPosts,
  ...november02ResearchPosts,
  ...november01ResearchPosts,
  ...october28ResearchBatch,
  ...october27ResearchBatch,
  ...october26ResearchBatch,
  ...october25ResearchBatch,
  ...october22ResearchBatch
];

researchPosts.push(...october13ResearchPosts);
researchPosts.push(...october12ResearchPosts);

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return blogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return researchPosts.find((post) => post.slug === slug); }
