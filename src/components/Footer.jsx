import { Camera, MessageCircle, Send } from 'lucide-react';

const currentYear = new Date().getFullYear();

const columns = [
  {
    title: 'Shop',
    links: ['Bouquets', 'Accessories', 'Hair Clips', 'Keychains', 'Bundles'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Shipping', 'Returns', 'FAQ'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookies'],
  },
];

const socials = [
  { label: 'Instagram', icon: Camera },
  { label: 'Twitter', icon: Send },
  { label: 'Facebook', icon: MessageCircle },
];

export default function Footer() {
  return (
    <footer data-reveal className="border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-base font-semibold text-text">Nabila Lilies</p>
            <p className="mt-3 max-w-xs text-sm text-text-muted">
              Lilies for every moment. Fresh, hand-picked and crafted with care.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-text">{column.title}</h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-text-muted">
            © {currentYear} Nabila Lilies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socials.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
