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
