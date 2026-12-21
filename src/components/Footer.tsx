import type { PageRoute } from '../data/soleData';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { scrollToCollections?: boolean }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary py-section">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="self-start font-display text-headline-lg text-soft-white cursor-pointer"
          >
            SŌLÉ
          </button>
          <p className="font-body text-body-md text-warm-cream/85 max-w-sm text-pretty">
            A little moment, a little magic. Specialty coffee beans, cold brews, and café essentials
            crafted for slow mornings.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md text-coffee-beige uppercase tracking-widest">
            Explore
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="font-body text-body-sm text-warm-cream hover:text-soft-white cursor-pointer"
          >
            Shop Coffee
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', { scrollToCollections: true })}
            className="font-body text-body-sm text-warm-cream hover:text-soft-white cursor-pointer"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="font-body text-body-sm text-warm-cream hover:text-soft-white cursor-pointer"
          >
            Café Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-body text-body-sm text-warm-cream hover:text-soft-white cursor-pointer"
          >
            Our Story
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-coffee-beige uppercase tracking-widest">
            Visit &amp; Contact
          </h3>
          <p className="font-body text-body-sm text-warm-cream">
            214 Rue Saint-Honoré · Open Daily 7:30 AM – 6:00 PM
          </p>
          <p className="font-body text-body-sm text-warm-cream">hello@solecoffee.com</p>
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-label text-label-md text-coffee-beige hover:text-soft-white cursor-pointer"
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-label text-label-md text-coffee-beige hover:text-soft-white cursor-pointer"
            >
              Pinterest
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="font-label text-label-md text-coffee-beige hover:text-soft-white cursor-pointer"
            >
              Journal
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl mt-section-sm pt-gutter-lg border-t border-warm-cream/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-sm text-warm-cream/75">
          © 2026 SŌLÉ Coffee &amp; Café. All rights reserved.
        </p>
        <p className="font-body text-body-sm text-warm-cream/75">Pronounced So-lay</p>
      </div>
    </footer>
  );
}
