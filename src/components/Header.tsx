import { useState, useRef, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import type { PageRoute, ProductItem } from '../data/soleData';
import { PRODUCTS } from '../data/soleData';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  currentPage: PageRoute;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (page: PageRoute, options?: { scrollToCollections?: boolean; productId?: string }) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; route: PageRoute; collections?: boolean }[] = [
  { label: 'Shop', route: 'shop' },
  { label: 'Collections', route: 'home', collections: true },
  { label: 'Café Menu', route: 'menu' },
  { label: 'Our Story', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function Header({
  currentPage,
  cartCount,
  searchQuery,
  onSearchChange,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const trimmed = searchQuery.trim().toLowerCase();
  const quickMatches: ProductItem[] = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.summary.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed)
      ).slice(0, 4)
    : [];

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigate(item.route, { scrollToCollections: item.collections });
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('home');
          }}
          className="flex items-baseline gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="font-display text-headline-md text-on-surface tracking-wide">
            SŌLÉ
          </span>
          <span className="hidden sm:inline font-label text-label-sm text-on-surface-variant tracking-widest uppercase">
            Café &amp; Roastery
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.collections &&
              (currentPage === item.route || (item.route === 'shop' && currentPage === 'product'));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-on-surface border-b-2 border-primary pb-0.5'
                    : 'text-on-surface hover:text-on-surface-variant pb-0.5 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setMobileMenuOpen(false);
            }}
            aria-label="Search coffee and café essentials"
            aria-expanded={searchOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {searchOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Search className="w-5 h-5" strokeWidth={1.75} />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.75} />
            <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-primary text-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setSearchOpen(false);
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.75} /> : <Menu className="w-5 h-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Expandable Search Drawer */}
      {searchOpen && (
        <div className="border-t border-outline-variant bg-surface-container-lowest animate-fade-in">
          <div className="max-w-3xl mx-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <Search className="w-5 h-5 text-on-surface-variant shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && trimmed) {
                    onNavigate('shop');
                    setSearchOpen(false);
                  }
                  if (e.key === 'Escape') {
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search beans, cold brew, drippers, gift boxes..."
                aria-label="Search products"
                className="w-full border-0 bg-transparent font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:ring-0 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="font-label text-label-md text-on-surface-variant hover:text-on-surface whitespace-nowrap cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface whitespace-nowrap cursor-pointer"
              >
                Close
              </button>
            </div>

            {trimmed && (
              <div className="border-t border-outline-variant/60 pt-gutter-sm flex flex-col gap-gutter-xs">
                {quickMatches.length > 0 ? (
                  <>
                    {quickMatches.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => {
                          onNavigate('product', { productId: product.id });
                          setSearchOpen(false);
                        }}
                        className="flex items-center justify-between gap-gutter-md py-gutter-sm px-gutter-sm -mx-gutter-sm rounded-md hover:bg-surface-container-low text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-gutter-md min-w-0">
                          <div className="w-10 h-12 rounded-sm overflow-hidden bg-surface-container shrink-0">
                            <SafeImage
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-headline text-title-md text-on-surface truncate">
                              {product.name}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant truncate">
                              {product.subtitleTag}
                            </span>
                          </div>
                        </div>
                        <span className="font-body text-title-md text-on-surface tabular-nums shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('shop');
                        setSearchOpen(false);
                      }}
                      className="self-start pt-gutter-xs font-label text-label-md text-primary underline underline-offset-4 hover:text-secondary cursor-pointer"
                    >
                      View all results in Shop
                    </button>
                  </>
                ) : (
                  <p className="font-body text-body-sm text-on-surface-variant py-gutter-xs">
                    No products matched “{searchQuery}”. Try searching for beans, mug, or cold brew.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface animate-fade-in"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive =
                !item.collections &&
                (currentPage === item.route || (item.route === 'shop' && currentPage === 'product'));
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`py-gutter-sm text-left font-label text-label-lg cursor-pointer ${
                    isActive ? 'text-primary font-semibold' : 'text-on-surface hover:text-on-surface-variant'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
