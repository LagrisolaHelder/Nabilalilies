import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

const navigation = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Bundles', href: '/shop/bundles' },
  { label: 'Hair Clips', href: '/shop/hair-clips' },
  { label: 'Keychains', href: '/shop/keychains' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
        aria-label="Main navigation"
      >
        <a href="/" aria-label="Home" className="text-lg font-semibold tracking-tight text-text">
          Nabila Lilies
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm text-text-muted transition-colors hover:text-text"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center text-text transition-colors hover:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Search size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center text-text transition-colors hover:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ShoppingBag size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center text-text transition-colors hover:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-bg px-4 py-3 md:hidden">
          {navigation.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm text-text transition-colors hover:text-text-muted"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
