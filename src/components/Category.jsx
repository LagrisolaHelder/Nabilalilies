const categories = [
  {
    title: "Bouquets",
    eyebrow: "",
    image:
      "https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Accessories",
    eyebrow: "",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function Category() {
  return (
    <section className="w-full bg-white px-4 py-14 text-neutral-900 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-left sm:mb-10">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-neutral-600">
            Explore our collection
          </p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-neutral-900">
            Shop by Category
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <article
              key={category.title}
              className="card group relative h-[420px] rounded-none overflow-hidden bg-base-200 shadow-none sm:h-[460px]"
            >
              <figure className="absolute inset-0">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </figure>

              <div className="card-body absolute inset-x-0 bottom-0 z-10 items-start justify-end bg-white/95 px-6 py-5 text-left text-neutral-900 sm:px-8 sm:py-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-neutral-700">
                  {category.eyebrow}
                </p>
                <h3 className="card-title text-3xl font-semibold text-neutral-900 sm:text-4xl">
                  {category.title}
                </h3>

                <div className="card-actions mt-3 w-full justify-start">
                  <a
                    href={`/${category.title.toLowerCase()}`}
                    className="btn rounded-none border-neutral-900 bg-neutral-900 px-7 text-sm text-white shadow-md hover:border-neutral-800 hover:bg-neutral-800"
                  >
                    Shop now
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
