import { Star } from 'lucide-react';

const reviews = [
  {
    quote: 'The flowers felt timeless and deeply personal. Every detail was considered, from the first conversation to the final arrangement.',
    name: 'Clara M.',
  },
  {
    quote: 'Nabila created a beautiful, effortless atmosphere. Refined, romantic, and completely unforgettable.',
    name: 'Inês R.',
  },
  {
    quote: 'Arrived perfectly fresh and beautifully presented. It made the whole day feel special from the very first look.',
    name: 'Sofia L.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" data-reveal className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">Kind Words</h2>
        <p className="mt-1 text-sm text-text-muted">What our customers say</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.name}
            className="flex flex-col gap-4 rounded-lg border border-border bg-bg p-6 shadow-card"
          >
            <div className="flex gap-0.5" aria-label="Rated 5 out of 5 stars">
              {[...Array(5)].map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current text-accent" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="text-sm leading-relaxed text-text-muted">
              “{review.quote}”
            </blockquote>
            <div className="mt-auto flex items-center gap-3 pt-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 text-sm font-semibold text-text">
                {review.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
              <span className="text-sm font-semibold text-text">{review.name}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
