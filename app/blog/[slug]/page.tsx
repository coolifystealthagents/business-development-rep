import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts,blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
import TocSync from '@/components/TocSync';
import ArticleBlocks from '@/components/ArticleBlocks';
import { DesktopToc, MobileToc, headingId } from '@/components/ArticleToc';

export function generateStaticParams(){return blogPosts.map(({slug})=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const post=blogBySlug(slug);return post?{title:post.title,description:post.description,alternates:{canonical:`/blog/${post.slug}`},openGraph:{type:'article',title:post.title,description:post.description,images:post.thumbnail?[post.thumbnail]:undefined}}:{} }
const displayDate=(value:string)=>new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(`${value}T00:00:00Z`));

export default async function BlogPostPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const post=blogBySlug(slug);if(!post)notFound();const related=blogPosts.filter((item)=>item.slug!==post.slug).slice(0,3);
  const rich=Boolean(post.blocks&&post.blocks.length);
  const tocItems=rich
    ?post.blocks!.filter((block):block is {type:'h2';text:string}=>block.type==='h2'&&!/^(references|sources)\b/i.test(block.text)).map((block)=>({id:headingId(block.text),label:block.text}))
    :post.sections.map((section)=>({id:headingId(section.heading),label:section.heading}));
  const heroMeta=<><p className="eyebrow">Home / Blog / {post.category}</p><h1>{post.title}</h1><p>{post.description}</p><p className="meta">{site.name} Editorial Team · Published <time dateTime={post.publishedAt}>{displayDate(post.publishedAt)}</time> · {post.readTime}</p></>;
  return <main className="article-page">
    <TocSync />
    {rich
      ?<header className="page-hero article-hero owner-split-hero"><div className="article-hero-copy">{heroMeta}</div>{post.thumbnail&&<div className="article-hero-media"><Image className="article-thumbnail" src={post.thumbnail} width={1200} height={630} sizes="(max-width: 900px) 92vw, 480px" alt={post.title} priority /></div>}</header>
      :<header className="page-hero article-hero">{heroMeta}{post.thumbnail&&<Image className="article-thumbnail" src={post.thumbnail} width={1200} height={630} sizes="(max-width: 900px) 90vw, 1100px" alt={post.title}/>}</header>}
    <section className="content-wrap article-layout">
      <article className={rich?'prose article-body':'prose'} id="article-body">
        <MobileToc items={tocItems}/>
        {rich
          ?<ArticleBlocks blocks={post.blocks!} />
          :<>
            {post.sections.map((section,index)=><section key={section.heading} id={headingId(section.heading)}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}{index===2&&<p>Use the <Link href={post.internalService}>specialist service role</Link> as a starting point for defining scope and evidence.</p>}{index===4&&<p><a href={post.source.url} rel="noopener noreferrer">{post.source.label}</a> provides public guidance that can help your team test the workflow assumptions.</p>}{index===6&&<p>Compare this approach with our guide to <Link href={post.internalSibling}>the next related workflow</Link>.</p>}</section>)}
            <h2>Common questions answered</h2>{post.faq.map((item)=><div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}
            <h2>Ready to create a clearer support role?</h2><p>Bring the workflow that consumes the most attention. We will help you shape the role, handoff, and review points.</p><Link id="cta-blog-final-bookcall" className="button primary" href="/contact-us">Book a free consultation</Link>
          </>}
      </article>
      <aside className="sidebar" data-article-sidebar>
        <div className="toc-card"><DesktopToc items={tocItems}/></div>
        <div className="sidebar-cta"><p className="eyebrow">Blog field guide</p><h3>Turn one recurring workflow into a clear role brief.</h3><p>Use the evidence, owner, exception, and review steps in this guide.</p><Link id="cta-blog-sidebar-schedulecall" className="button" href="/contact-us">Schedule a free call</Link></div>
      </aside>
    </section>
    <section className="section related-reading"><div className="section-heading"><p className="eyebrow">Related Blog articles</p><h2>Keep building the system.</h2></div><div className="article-grid">{related.map((item)=><Link className="article-card" href={`/blog/${item.slug}`} key={item.slug}><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></section>
  </main>;
}
