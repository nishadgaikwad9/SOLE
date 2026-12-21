import { ArrowRight } from 'lucide-react';
import {
  COLLECTIONS,
  IMAGES,
  PRODUCTS,
  type PageRoute,
  type ProductCategory,
  type ProductItem,
} from '../data/soleData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (
    page: PageRoute,
    options?: { category?: ProductCategory; productId?: string }
  ) => void;
  onQuickAdd: (product: ProductItem) => void;
  recentlyAddedId: string | null;
}

const FEATURED_IDS = ['signature-beans', 'ceramic-mug', 'pour-over-kit', 'ritual-gift-box'];

export function HomePage({ onNavigate, onQuickAdd, recentlyAddedId }: HomePageProps) {
  const featuredProducts = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is ProductItem => Boolean(p)
  );

  return (
    <div className="flex flex-col">
      {/* Hero Split */}
      <section className="py-section lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
              Small-Batch Specialty Roastery · 214 Rue Saint-Honoré
            </span>
            <h1 className="font-display text-display-lg text-on-surface text-balance">
              A little moment, a little magic.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Single-origin Arabica beans roasted fresh each week, slow-steeped cold brew, and
              tactile stoneware essentials crafted for unhurried mornings.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('shop', { category: 'all' })}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary cursor-pointer whitespace-nowrap"
              >
                <span>Shop Coffee &amp; Essentials</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-gutter-xl py-gutter-md font-label text-label-lg hover:border-secondary cursor-pointer whitespace-nowrap"
              >
                Explore Café Menu
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
              <SafeImage
                src={IMAGES.heroCafePour}
                alt="Silky espresso poured into a warm ceramic cup at SŌLÉ"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Curated Collections */}
      <section id="collections" className="py-section bg-surface-container-low scroll-mt-20">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
                Curated Collections
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">
                Crafted for your morning ritual
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'all' })}
              className="self-start md:self-auto font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary cursor-pointer whitespace-nowrap"
            >
              View All Products
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => onNavigate('shop', { category: col.targetCategory })}
                className="group h-full text-left bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-md hover:border-secondary cursor-pointer"
              >
                <div className="aspect-[4/3] w-full rounded-md overflow-hidden bg-surface-container">
                  <SafeImage
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs flex-1 px-1 pb-1">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-widest">
                    {col.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">{col.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {col.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bestsellers */}
      <section className="py-section bg-surface border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
                The SŌLÉ Pantry
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">
                Most-loved essentials
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop', { category: 'all' })}
              className="self-start md:self-auto font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary cursor-pointer whitespace-nowrap"
            >
              Shop Full Catalog
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group h-full bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-md hover:border-secondary"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('product', { productId: product.id })}
                    className="w-full aspect-[3/4] rounded-md bg-surface-container overflow-hidden block cursor-pointer"
                  >
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="flex flex-col gap-gutter-xs flex-1">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                      {product.subtitleTag}
                    </span>
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onNavigate('product', { productId: product.id })}
                        className="text-left font-headline text-title-lg text-on-surface hover:text-secondary cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <span className="font-body text-title-md text-on-surface tabular-nums shrink-0 pt-0.5">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {product.summary}
                    </p>
                  </div>
                  <div className="pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-secondary cursor-pointer whitespace-nowrap"
                    >
                      {isAdded ? 'Added to Bag' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Café & Story Strip */}
      <section className="py-section lg:py-section-lg bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
              <SafeImage
                src={IMAGES.storyCafeInterior}
                alt="Sunlit interior of SŌLÉ flagship café"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-gutter-lg flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
              Our Love for Coffee
            </span>
            <h2 className="font-display text-display-md text-on-surface text-balance">
              Visit our flagship café &amp; tasting room.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Step into warm plaster walls, sunlight on travertine tables, and the aroma of freshly
              ground micro-lots paired with warm cultured-butter croissants.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary cursor-pointer whitespace-nowrap"
              >
                Read Our Story
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="font-label text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary cursor-pointer whitespace-nowrap"
              >
                214 Rue Saint-Honoré
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
