import './global.css'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <article className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-lg">
        <div className="relative flex h-64 items-center justify-center bg-emerald-50">
          <span
            className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700 shadow-sm"
            aria-label="New arrival"
          >
            New
          </span>
          <div
            className="flex h-32 w-32 items-center justify-center rounded-full bg-emerald-100 text-6xl"
            aria-hidden="true"
          >
            🌿
          </div>
        </div>

        <div className="p-6">
          <div className="mb-2 flex items-start justify-between gap-4">
            <h1 className="text-xl font-semibold text-slate-900">Peace Lily</h1>
            <p className="text-lg font-bold text-emerald-700">$34</p>
          </div>
          <p className="mb-6 leading-relaxed text-slate-600">
            A lush, easy-care plant that brings a calm, fresh feel to any room.
          </p>
          <button
            type="button"
            className="w-full rounded-lg bg-slate-900 px-4 py-3 font-medium text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
          >
            Add to cart
          </button>
        </div>
      </article>
    </main>
  )
}

export default App
