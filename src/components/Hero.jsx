import heroImage from '../assets/hero.png';

export default function Hero() {
  return (
    <section
      data-reveal
      className="relative flex min-h-[520px] items-center overflow-hidden bg-cover bg-center md:min-h-[600px]"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
        <div className="max-w-xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-text">
            Shop for all lilies things
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-text md:text-6xl">
            Lilies for every moment
          </h1>
          <p className="mt-5 max-w-md text-base text-text-muted md:text-lg">
            Hand-picked bouquets, accessories and keepsakes — crafted for the moments that matter.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#best-selling"
              className="inline-flex h-12 items-center rounded-lg bg-accent px-7 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Shop All
            </a>
            <a
              href="#category"
              className="inline-flex h-12 items-center rounded-lg border border-border bg-bg px-7 text-sm font-semibold text-text transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
