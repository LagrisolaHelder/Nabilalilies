import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    quote: 'The flowers felt timeless and deeply personal. Every detail was considered, from the first conversation to the final arrangement.',
    name: 'Clara M.',
  },
  {
    quote: 'Nabila created a beautiful, effortless atmosphere. Refined, romantic, and completely unforgettable.',
    name: 'Inês R.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="min-h-[50vh] bg-white px-6 py-16 text-[#1e1e1a] lg:px-12">
      <div className="mx-auto flex min-h-[calc(50vh-8rem)] max-w-7xl flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#1e1e1a]/15 pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em]">Kind words</p>
          <Quote aria-hidden="true" className="h-5 w-5 stroke-[1.25]" />
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-2 md:gap-16">
          {reviews.map((review) => (
            <article key={review.name} className="grid content-between gap-10">
              <blockquote className="max-w-xl font-serif text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
                “{review.quote}”
              </blockquote>

              <div className="flex items-end justify-between">
                <p className="text-xs uppercase tracking-[0.22em]">{review.name}</p>
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      aria-hidden="true"
                      className="h-3 w-3 fill-current stroke-current"
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
