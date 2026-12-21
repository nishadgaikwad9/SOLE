import { useState, useEffect } from 'react';
import { PRODUCTS, type ProductCategory, type ProductItem } from '../data/soleData';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailPageProps {
  product: ProductItem;
  onNavigateShop: (category: ProductCategory) => void;
  onSelectProduct: (productId: string) => void;
  onAddVariantToCart: (payload: {
    product: ProductItem;
    size: string;
    price: number;
    grind?: string;
  }) => void;
}

export function ProductDetailPage({
  product,
  onNavigateShop,
  onSelectProduct,
  onAddVariantToCart,
}: ProductDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState(product.gallery[0] || product.image);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [selectedGrind, setSelectedGrind] = useState(product.grindOptions?.[0] ?? '');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedImage(product.gallery[0] || product.image);
    setSelectedSizeIndex(0);
    setSelectedGrind(product.grindOptions?.[0] ?? '');
    setAddedFeedback(false);
  }, [product]);

  const currentSize = product.sizes[selectedSizeIndex] ?? product.sizes[0];
  const relatedProducts = product.relatedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is ProductItem => Boolean(p));

  const handleAdd = () => {
    onAddVariantToCart({
      product,
      size: currentSize.label,
      price: currentSize.price,
      grind: product.grindOptions ? selectedGrind : undefined,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  return (
    <div className="flex flex-col">
      {/* Product Detail Split */}
      <section className="py-section bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-label text-label-md text-on-surface-variant"
          >
            <button
              type="button"
              onClick={() => onNavigateShop('all')}
              className="hover:text-on-surface cursor-pointer"
            >
              Shop
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigateShop(product.category)}
              className="hover:text-on-surface cursor-pointer"
            >
              {product.categoryLabel}
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-on-surface">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left: Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
                <SafeImage
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-gutter-md">
                {product.gallery.map((imgUrl, idx) => {
                  const isActive = selectedImage === imgUrl;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      className={`aspect-square rounded-md overflow-hidden bg-surface-container cursor-pointer transition-colors ${
                        isActive
                          ? 'border-2 border-primary'
                          : 'border border-outline-variant hover:border-secondary'
                      }`}
                    >
                      <SafeImage
                        src={imgUrl}
                        alt={`${product.name} preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Info & Purchase Controls */}
            <div className="lg:col-span-6 lg:pl-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface-variant uppercase tracking-widest">
                  {product.categoryLabel}
                </span>
                <div className="flex items-start justify-between gap-gutter-md">
                  <h1 className="font-display text-display-md text-on-surface text-balance">
                    {product.shortName}
                  </h1>
                  <span className="font-headline text-headline-md text-on-surface tabular-nums shrink-0 pt-1">
                    ${currentSize.price.toFixed(2)}
                  </span>
                </div>
              </div>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {product.description}
              </p>

              {/* Spec Strip */}
              <div className="grid grid-cols-3 gap-gutter-md py-gutter-md border-y border-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                    {product.roastOrSpecLabel}
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    {product.roastOrSpecValue}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                    {product.originOrMaterialLabel}
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    {product.originOrMaterialValue}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                    {product.notesOrDetailLabel}
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    {product.notesOrDetailValue}
                  </span>
                </div>
              </div>

              {/* Available Sizes */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-surface">
                  {product.category === 'beans' || product.category === 'ground'
                    ? 'Bag Size'
                    : 'Option'}
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {product.sizes.map((sizeOption, index) => {
                    const isActive = index === selectedSizeIndex;
                    return (
                      <button
                        key={sizeOption.label}
                        type="button"
                        onClick={() => setSelectedSizeIndex(index)}
                        className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-md tabular-nums cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-primary text-on-primary border border-primary'
                            : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary'
                        }`}
                      >
                        {sizeOption.label} · ${sizeOption.price.toFixed(2)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grind Selection */}
              {product.grindOptions && product.grindOptions.length > 0 && (
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-on-surface">Grind</span>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    {product.grindOptions.map((grind) => {
                      const isActive = grind === selectedGrind;
                      return (
                        <button
                          key={grind}
                          type="button"
                          onClick={() => setSelectedGrind(grind)}
                          className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-md cursor-pointer whitespace-nowrap ${
                            isActive
                              ? 'bg-primary text-on-primary border border-primary'
                              : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-secondary'
                          }`}
                        >
                          {grind}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Add to Cart CTA */}
              <div className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary cursor-pointer tabular-nums"
                >
                  {addedFeedback
                    ? 'Added to Bag'
                    : `Add to Cart — $${currentSize.price.toFixed(2)}`}
                </button>
              </div>

              {/* Brewing / Care Instructions */}
              <div className="bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {product.brewingInstructionsTitle}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {product.brewingInstructions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-section bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <h2 className="font-headline text-headline-lg text-on-surface">Pairs Beautifully With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item.id)}
                className="group h-full text-left bg-surface-container-lowest rounded-lg border border-outline-variant p-gutter-md flex flex-col gap-gutter-md hover:border-secondary cursor-pointer"
              >
                <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-surface-container">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-gutter-sm w-full">
                  <h3 className="font-headline text-title-lg text-on-surface">{item.name}</h3>
                  <span className="font-body text-title-md text-on-surface tabular-nums shrink-0 pt-0.5">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
