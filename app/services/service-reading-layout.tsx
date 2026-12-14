import type { ReactNode } from 'react';

export type ReadingSection = readonly [fragment: string, label: string];

export function ServiceReadingLayout({
  sections,
  children,
}: {
  sections: readonly ReadingSection[];
  children: ReactNode;
}) {
  return (
    <div className="nx-wrap growth-reading-layout" data-service-reading="">
      <nav className="growth-reading-nav" aria-labelledby="service-contents-heading">
        <p id="service-contents-heading">On this page</p>
        <ul>
          {sections.map(([fragment, label]) => (
            <li key={fragment}>
              <a href={`#${fragment}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="growth-reading-content">{children}</div>
    </div>
  );
}

export function ServiceIntro({
  title,
  description,
  directoryLink,
  actions,
  image,
}: {
  title: string;
  description: string;
  directoryLink: ReactNode;
  actions: ReactNode;
  image: ReactNode;
}) {
  return (
    <header className="nx-wrap rx-detail-hero" data-unified-service-intro="" data-long-title={title.length > 48 ? "" : undefined}>
      {directoryLink}
      <div className="rx-detail-heading">
        <div className="service-layout-title" data-service-masthead="brief-and-photo">
          <p className="nx-label">Business Development Rep</p>
          <h1>{title}</h1>
        </div>
        <div>
          <p className="nx-lead">{description}</p>
          <div className="nx-actions">{actions}</div>
        </div>
        {image}
      </div>
    </header>
  );
}

export function ServiceStage({
  id,
  stage,
  as: Tag = 'section',
  className = '',
  children,
}: {
  id?: string;
  stage: 'scope' | 'workflow' | 'example' | 'handoff' | 'faq' | 'contact';
  as?: 'section' | 'footer';
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} data-service-stage={stage} className={className || undefined}>
      {children}
    </Tag>
  );
}
