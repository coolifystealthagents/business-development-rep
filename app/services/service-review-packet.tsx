import data from './service-review-content.json';

type ServiceReview = {
  title: string;
  setup: string;
  fields: string[];
  review: string;
  nextReview: string;
  question: string;
  answer: string;
};

export const reviews: Readonly<Partial<Record<string, ServiceReview>>> = data;

export function ServiceReviewPacket({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <section className="growth-review-packet" id="review-packet" aria-labelledby="review-packet-title">
      <header className="growth-review-setup">
        <p className="growth-review-eyebrow">Preparing the first assignment</p>
        <h2 id="review-packet-title">{review.title}</h2>
        <p>{review.setup}</p>
      </header>
      <div className="growth-review-grid">
        <div className="growth-review-fields">
          <h3>What to record</h3>
          <ul>
            {review.fields.map((field) => <li key={field}>{field}</li>)}
          </ul>
        </div>
        <div className="growth-review-check">
          <h3>How to review the handoff</h3>
          <p>{review.review}</p>
          <p data-redo-review="">{review.nextReview}</p>
        </div>
      </div>
    </section>
  );
}

export function ServiceReviewQuestion({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <details data-service-review-question="">
      <summary>{review.question}</summary>
      <p>{review.answer}</p>
    </details>
  );
}
