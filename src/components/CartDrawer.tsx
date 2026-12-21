import { useState, useEffect } from 'react';
import { X, Plus, Minus, Trash2, Check } from 'lucide-react';
import type { CartItem } from '../data/soleData';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onShopClick: () => void;
}

const FREE_SHIPPING_THRESHOLD = 60;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onShopClick,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    if (!open && step === 'confirmed') {
      setStep('bag');
    }
    if (open && items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [open, items.length, step]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6.0;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNumber = `SL-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(refNumber);
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso-brown/45 backdrop-blur-[2px] animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div className="w-full max-w-md bg-surface-container-lowest h-full flex flex-col justify-between p-gutter-lg sm:p-gutter-xl border-l border-outline-variant animate-drawer-in">
        {/* Top Section */}
        <div className="flex flex-col gap-gutter-lg overflow-y-auto flex-1 pr-1">
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md shrink-0">
            <h2 className="font-headline text-headline-md text-on-surface">
              {step === 'bag' && 'Your Bag'}
              {step === 'checkout' && 'Delivery Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container-low cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>

          {step === 'bag' && (
            <>
              {items.length > 0 && (
                <div className="bg-surface-container-low rounded-md px-gutter-md py-gutter-sm flex flex-col gap-1.5">
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {remainingForFreeShipping > 0
                      ? `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary shipping.`
                      : 'Your order qualifies for complimentary shipping.'}
                  </p>
                  <div className="w-full h-1.5 rounded-full bg-outline-variant/60 overflow-hidden">
                    <div
                      className="h-full bg-primary transition-transform duration-300 origin-left"
                      style={{
                        transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})`,
                      }}
                    />
                  </div>
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-12 flex flex-col items-start gap-gutter-md">
                  <p className="font-body text-body-md text-on-surface-variant">
                    Your bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onShopClick();
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-outline-variant bg-surface px-gutter-lg py-gutter-sm font-label text-label-md text-on-surface hover:border-secondary cursor-pointer"
                  >
                    Browse Coffee &amp; Essentials
                  </button>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-outline-variant/60">
                  {items.map((item) => (
                    <div key={item.key} className="flex items-start gap-gutter-md py-gutter-md">
                      <div className="w-16 h-20 rounded-sm overflow-hidden bg-surface-container shrink-0">
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-headline text-title-md text-on-surface leading-snug">
                            {item.name}
                          </h3>
                          <span className="font-body text-title-md text-on-surface tabular-nums shrink-0">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                        </div>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          {item.size}
                          {item.grind ? ` · ${item.grind}` : ''}
                        </p>
                        <div className="flex items-center justify-between pt-gutter-xs">
                          <div className="inline-flex items-center border border-outline-variant rounded-full bg-surface">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-secondary cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center font-label text-label-md tabular-nums text-on-surface">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-on-surface hover:text-secondary cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-error cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Camille Laurent"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="camille@example.com"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Shipping Address</span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="24 Rue de Rivoli"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Postal Code</span>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="75001"
                  className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <div className="bg-surface-container-low rounded-md p-gutter-md flex flex-col gap-1.5 mt-gutter-xs">
                <div className="flex items-center justify-between font-body text-body-sm text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between font-body text-body-sm text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="tabular-nums">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex items-center justify-between font-title text-title-md text-on-surface border-t border-outline-variant pt-gutter-xs mt-gutter-xs">
                  <span>Total (Pay on Delivery / Invoice)</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="py-6 flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <Check className="w-6 h-6" strokeWidth={2} />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Reference {orderRef}
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Thank you, {customerName || 'friend'}.
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Your SŌLÉ order is confirmed and queued for small-batch roasting. We have sent a
                  receipt summary to {customerEmail || 'your inbox'}.
                </p>
              </div>
              <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-1 font-body text-body-sm text-on-surface-variant">
                <span>Delivering to: {address || 'Flagship Pickup'}, {postalCode}</span>
                <span>Estimated dispatch: Within 24 hours</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA Area */}
        <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md shrink-0">
          {step === 'bag' && (
            <>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface-variant">Subtotal</span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </>
          )}

          {step === 'checkout' && (
            <div className="flex flex-col gap-gutter-sm">
              <button
                type="submit"
                form="checkout-form"
                className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary cursor-pointer"
              >
                Place Order — ${total.toFixed(2)}
              </button>
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="w-full inline-flex items-center justify-center rounded-full border border-outline-variant py-gutter-sm font-label text-label-md text-on-surface hover:border-secondary cursor-pointer"
              >
                Back to Bag
              </button>
            </div>
          )}

          {step === 'confirmed' && (
            <button
              type="button"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-secondary cursor-pointer"
            >
              Continue Exploring
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
