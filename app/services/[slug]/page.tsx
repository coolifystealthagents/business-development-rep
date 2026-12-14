import { confirmedOfferings, ConfirmedOffering } from '../confirmed-offerings';
import { serviceEditorial } from '../editorial';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import d from '../../refresh-data.json';
import {ServiceExperience} from '../../experience';
export function generateStaticParams(){return [...d.services.map(s=>s.slug),...Object.keys(confirmedOfferings)].map(slug=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const offering = confirmedOfferings[slug];
  if (offering) return { title: offering.title, description: offering.deliverable, alternates: { canonical: `/services/${slug}` }, openGraph: { images: [{ url: offering.photo, alt: offering.alt }] } };
  const s=d.services.find(s=>s.slug===slug);return s?{title:serviceEditorial[slug]?.[0]??s.title,description:s.description,alternates:{canonical:'/services/'+s.slug},openGraph:{images:[s.image]}}:{}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const offering = confirmedOfferings[slug];
  if (offering) return <main id="main-content" tabIndex={-1} className="nx-page nx-growth rx-detail"><ConfirmedOffering offering={offering} slug={slug} /></main>;
  const s=d.services.find(s=>s.slug===slug);if(!s)notFound();return <ServiceExperience s={s}/>}
