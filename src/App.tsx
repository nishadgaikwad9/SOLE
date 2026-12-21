import { useState, useEffect, useCallback } from 'react';
import {
  PRODUCTS,
  type CartItem,
  type PageRoute,
  type ProductCategory,
  type ProductItem,
} from './data/soleData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CafeMenuPage } from './pages/CafeMenuPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const CART_STORAGE_KEY = 'sole_roastery_cart_v1';

function readInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry.key === 'string' &&
        typeof entry.productId === 'string' &&
        typeof entry.name === 'string' &&
        typeof entry.price === 'number' &&
        typeof entry.qty === 'number' &&
        entry.qty > 0
    );
  } catch {
    return [];
  }
}

function parseHash(): { page: PageRoute; productId: string } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'collections') return { page: 'home', productId: 'signature-beans' };
  if (hash === 'shop') return { page: 'shop', productId: 'signature-beans' };
  if (hash === 'menu') return { page: 'menu', productId: 'signature-beans' };
  if (hash === 'about') return { page: 'about', productId: 'signature-beans' };
  if (hash === 'contact') return { page: 'contact', productId: 'signature-beans' };
  if (hash.startsWith('product/')) {
    const id = hash.slice('product/'.length);
    const exists = PRODUCTS.some((p) => p.id === id);
    return { page: 'product', productId: exists ? id : 'signature-beans' };
  }
  return { page: 'home', productId: 'signature-beans' };
}

export default function App() {
  const [routeState, setRouteState] = useState<{ page: PageRoute; productId: string }>(() =>
    parseHash()
  );
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => readInitialCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or sandbox errors
    }
  }, [cart]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRouteState(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (
      page: PageRoute,
      options?: {
        category?: ProductCategory;
        productId?: string;
        scrollToCollections?: boolean;
      }
    ) => {
      if (options?.category) {
        setSelectedCategory(options.category);
      }

      const nextProductId = options?.productId ?? routeState.productId;
      setRouteState({ page, productId: nextProductId });

      const targetHash =
        page === 'home'
          ? options?.scrollToCollections
            ? '#collections'
            : '#/'
          : page === 'product'
            ? `#/product/${nextProductId}`
            : `#/${page}`;

      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (options?.scrollToCollections) {
        window.setTimeout(() => {
          const el = document.getElementById('collections');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [routeState.productId]
  );

  const addVariantToCart = useCallback(
    ({
      product,
      size,
      price,
      grind,
    }: {
      product: ProductItem;
      size: string;
      price: number;
      grind?: string;
    }) => {
      const key = `${product.id}__${size}__${grind ?? ''}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            price,
            qty: 1,
            size,
            grind,
          },
        ];
      });
      setRecentlyAddedId(product.id);
      window.setTimeout(() => {
        setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
      }, 1200);
    },
    []
  );

  const quickAddProduct = useCallback(
    (product: ProductItem) => {
      const defaultSize = product.sizes[0] ?? { label: 'Standard', price: product.price };
      addVariantToCart({
        product,
        size: defaultSize.label,
        price: defaultSize.price,
        grind: product.grindOptions?.[0],
      });
    },
    [addVariantToCart]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const activeProduct =
    PRODUCTS.find((p) => p.id === routeState.productId) ?? PRODUCTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={routeState.page}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1 flex flex-col">
        {routeState.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onQuickAdd={quickAddProduct}
            recentlyAddedId={recentlyAddedId}
          />
        )}

        {routeState.page === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onSelectProduct={(productId) => navigate('product', { productId })}
            onAddToCart={quickAddProduct}
            recentlyAddedId={recentlyAddedId}
          />
        )}

        {routeState.page === 'product' && (
          <ProductDetailPage
            product={activeProduct}
            onNavigateShop={(category) => navigate('shop', { category })}
            onSelectProduct={(productId) => navigate('product', { productId })}
            onAddVariantToCart={addVariantToCart}
          />
        )}

        {routeState.page === 'menu' && <CafeMenuPage />}
        {routeState.page === 'about' && <AboutPage />}
        {routeState.page === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={clearCart}
        onShopClick={() => navigate('shop', { category: 'all' })}
      />
    </div>
  );
}
