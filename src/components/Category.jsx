import { ArrowRight } from 'lucide-react';

const categories = [
  {
    title: 'Bouquets',
    href: '/shop/bouquets',
    image:
      'https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Accessories',
    href: '/shop/accessories',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Hair Clips',
    href: '/shop/hair-clips',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Keychains',
    href: '/shop/keychains',
    image:
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80',
  },
];

export default function Category() {
  return (
    <section id="category" data-reveal className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">Shop by Category</h2>
          <p className="mt-1 text-sm text-text-muted">Explore our collection</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
        {categories.map((category) => (
          <a
            key={category.title}
            href={category.href}
            className="group overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-colors hover:border-text/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="aspect-square overflow-hidden bg-surface-2">
              <img
                src={category.image}
                alt={category.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-300 motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between px-3 py-3">
              <span className="text-sm font-medium text-text">{category.title}</span>
              <ArrowRight className="h-4 w-4 text-text-muted transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
