import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  SHOP_CATEGORIES,
  type ProductCategory,
  type ProductItem,
} from '../data/soleData';
import { SafeImage } from '../components/SafeImage';

interface ShopPageProps {
  selectedCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  searchQuery: string;
  onClearSearch: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: ProductItem) => void;
  recentlyAddedId: string | null;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function ShopPage({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onClearSearch,
  onSelectProduct,
  onAddToCart,
  recentlyAddedId,
}: ShopPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.notesOrDetailValue.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="flex flex-col flex-1">
      {/* Page Header */}
      <section className="pt-section pb-section-sm bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
            The SŌLÉ Pantry
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <h1 className="font-display text-display-md text-on-surface text-balance">
              Shop Coffee &amp; Essentials
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Small-batch Arabica beans, ground blends, slow-steeped cold brews, brewing tools, and
              curated gift sets.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar + Product Grid */}
      <section className="py-section bg-surface-container-low flex-1">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Category Filter Tabs & Sort */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Product categories"
            >
              {SHOP_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                const label = cat.id === 'all' ? `${cat.label} (${PRODUCTS.length})` : cat.label;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(cat.id)}
                    className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-gutter-sm shrink-0">
              <label htmlFor="sort-select" className="font-label text-label-md text-on-surface-variant">
                Sort
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-full border border-outline-variant bg-surface-container-lowest px-gutter-lg py-gutter-xs font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="flex items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-sm">
              <p className="font-body text-body-sm text-on-surface-variant">
                Showing {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'} for “
                <span className="text-on-surface font-medium">{searchQuery.trim()}</span>”
              </p>
              <button
                type="button"
                onClick={onClearSearch}
                className="font-label text-label-md text-primary underline underline-offset-4 hover:text-secondary cursor-pointer whitespace-nowrap"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <p className="font-headline text-headline-md text-on-surface">
                No matching essentials found.
              </p>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Try clearing your search or switching back to all categories to view our full pantry.
              </p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  onClearSearch();
                }}
                className="rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-sm font-label text-label-md hover:bg-secondary cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => {
                const isAdded = recentlyAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group h-full bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-md hover:border-secondary"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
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
                          onClick={() => onSelectProduct(product.id)}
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

                    <footer className="pt-gutter-xs">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-secondary cursor-pointer whitespace-nowrap"
                      >
                        {isAdded ? 'Added to Bag' : 'Add to Cart'}
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
