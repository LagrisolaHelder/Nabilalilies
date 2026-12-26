export default function Promo() {
  return (
    <section aria-label="Promotion" data-reveal className="bg-accent text-accent-fg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-3 text-center text-sm">
        <span>Save 20% when you buy as a bundle</span>
        <code className="rounded border border-accent-fg/30 px-2 py-0.5 font-mono text-xs font-semibold tracking-wide">
          LILY20
        </code>
      </div>
    </section>
  );
}
