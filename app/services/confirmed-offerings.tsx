import { ServiceReviewPacket, ServiceReviewQuestion } from './service-review-packet';
import { ServiceIntro, ServiceReadingLayout, ServiceStage } from './service-reading-layout';
import Image from 'next/image';
import Link from 'next/link';
import data from './confirmed-offerings.json';
import './confirmed-offerings.css';

type Offering = {
  title: string;
  group: string;
  workflow: string[];
  example: string;
  deliverable: string;
  owner: string;
  photo: string;
  alt: string;
  editorial?: {
    heading?: string;
    sections: { heading: string; paragraphs: string[] }[];
    questions: { question: string; answer: string }[];
  };
};

export const confirmedOfferings: Record<string, Offering> = data;
const groups = [
  [
    "research",
    "Account and market research"
  ],
  [
    "outreach",
    "Outreach and qualification"
  ],
  [
    "partners",
    "Channel and partner operations"
  ],
  [
    "enablement",
    "Sales operations and enablement"
  ]
];

export function ConfirmedDirectory() {
  return <section className="confirmed-directory signal-specialties" id="additional-services" aria-labelledby="additional-services-title">
    <header>
      <h2 id="additional-services-title">Specialist business development support</h2>
      <nav aria-label="Specialist service categories">{groups.map(([id, title]) => <a key={id} href={`#specialist-${id}`}>{title}</a>)}</nav>
    </header>
    {groups.map(([id, title]) => <section className="confirmed-category" id={`specialist-${id}`} key={id} aria-labelledby={`specialist-${id}-title`}>
      <h3 id={`specialist-${id}-title`}>{title}</h3>
      <ul>{Object.entries(confirmedOfferings).filter(([, offering]) => offering.group === id).map(([slug, offering]) =>
        <li key={slug}><Link className="confirmed-card" href={`/services/${slug}`}>
          <span className="confirmed-card-photo"><Image src={offering.photo} alt="" fill sizes="(max-width: 700px) 90vw, 27vw" /></span>
          <span><strong>{offering.title}</strong><span>{offering.deliverable}</span></span>
        </Link></li>)}</ul>
    </section>)}
  </section>;
}

export function ConfirmedOffering({ offering, slug }: { offering: Offering; slug: string }) {
  return <article className="confirmed-offering growth-service-page">
    <ServiceIntro
      title={offering.editorial?.heading ?? offering.title}
      description={offering.deliverable}
      directoryLink={<Link className="nx-back" href="/services#additional-services">All services</Link>}
      image={<figure className="nx-photo"><Image src={offering.photo} alt={offering.alt} fill priority sizes="(max-width: 800px) 90vw, 46vw" /></figure>}
      actions={<>
        <Link className="nx-button" href="/contact-us">Discuss this workflow</Link>
        <Link className="nx-button nx-quiet" href="#offering-scope">Read the working brief</Link>
      </>}
    />
    <ServiceReadingLayout sections={[
      ['offering-scope', 'Scope'],
      ['offering-workflow', 'Workflow'],
      ['offering-example', 'Worked example'],
      ['offering-handoff', 'Owner handoff'],
      ['review-packet', 'Review checklist'],
      ['offering-faq', 'FAQ'],
    ]}>
      <ServiceStage stage="scope" id="offering-scope">
        <h2>Work within the agreed scope</h2>
        {offering.editorial?.sections.slice(0, 2).map((section) => (
          <div key={section.heading}>
            <h3>{section.heading}</h3>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ))}
      </ServiceStage>
      <ServiceStage stage="workflow" id="offering-workflow">
        <h2>How the role gets started</h2>
        <ol className="growth-workflow-steps">{offering.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
      </ServiceStage>
      <ServiceStage stage="example" id="offering-example" className="growth-reading-example">
        <h2>How a real exception reaches the right owner</h2><p>{offering.example}</p>
        {offering.editorial?.sections.slice(2).map((section) => (
          <div key={section.heading}>
            <h3>{section.heading}</h3>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ))}
      </ServiceStage>
      <ServiceStage stage="handoff" id="offering-handoff" className="growth-reading-handoff">
        <h2>The handoff your team can review</h2><p>{offering.deliverable}</p><h3>Who owns the decision</h3><p>{offering.owner}</p>
      </ServiceStage>
      <ServiceReviewPacket slug={slug} />
      <ServiceStage stage="faq" id="offering-faq" className="rx-detail-faq">
        <h2>Questions before starting</h2>
        <details><summary>What should be included in the first example?</summary><p>{offering.deliverable} Use fictional or redacted records when scoping the work.</p></details>
        <details><summary>Where do exceptions go?</summary><p>{offering.owner}</p></details>
        {offering.editorial?.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
        <ServiceReviewQuestion slug={slug} />
      </ServiceStage>
      <ScopeExample id={offering.editorial?.heading ?? offering.title} />
      <ServiceStage stage="contact" as="footer" className="growth-reading-next">
        <h2>Plan the first handoff</h2><p>Bring a representative task, its approved source and the name of the reviewer.</p><Link className="confirmed-action" href="/contact-us">Schedule a consultation</Link>
      </ServiceStage>
    </ServiceReadingLayout>
  </article>;
}
import ScopeExample from "./ScopeExample";
