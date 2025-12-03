import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface CartProps {
  onNavigate: (screen: string) => void;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export function Cart({ onNavigate }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Bamboo Utensil Set',
      price: 45000,
      image: 'https://images.unsplash.com/photo-1605615016732-03add3ee505d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzY0NjAwMDU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quantity: 2,
    },
    {
      id: '2',
      name: 'Handmade Ceramic Bowl',
      price: 125000,
      image: 'https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWMlMjBwb3R0ZXJ5fGVufDF8fHx8MTc2NDYyNjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quantity: 1,
    },
    {
      id: '3',
      name: 'Organic Cotton Tote Bag',
      price: 85000,
      image: 'https://images.unsplash.com/photo-1712842959473-9a7235e5810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwYmFnfGVufDF8fHx8MTc2NDY2OTU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quantity: 1,
    },
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 15000;
  const discount = 0;
  const total = subtotal + shipping - discount;

  const handleCheckout = () => {
    onNavigate('success');
  };

  return (
    <div className="min-h-screen bg-[var(--off-white)] pb-32">
      {/* Header */}
      <div className="bg-[var(--sage-green)] px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('home')}>
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white">Shopping Cart</h2>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-6 mt-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-[var(--beige-light)] rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-5xl">🛒</span>
            </div>
            <h3 className="text-[var(--charcoal)] mb-2">Your cart is empty</h3>
            <p className="text-[var(--charcoal)] opacity-60 mb-6">
              Add some eco-friendly products to get started
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="bg-[var(--sage-green)] text-white px-8 py-3 rounded-full"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 shadow-sm flex gap-4"
                >
                  <div className="w-24 h-24 bg-[var(--beige-light)] rounded-xl overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[var(--charcoal)] flex-1 pr-2">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[var(--earth-terracotta)] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[var(--sage-green-dark)] mb-auto">
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 bg-[var(--beige-light)] rounded-lg flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4 text-[var(--charcoal)]" />
                      </button>
                      <span className="text-[var(--charcoal)] min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 bg-[var(--sage-green)] rounded-lg flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="flex-1 px-4 py-2 bg-[var(--beige-light)] rounded-lg outline-none"
                />
                <button className="bg-[var(--sage-green)] text-white px-6 py-2 rounded-lg">
                  Apply
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Summary */}
      {cartItems.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--beige)] px-6 py-6 shadow-lg">
          <div className="max-w-md mx-auto">
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[var(--charcoal)] opacity-80">Subtotal</span>
                <span className="text-[var(--charcoal)]">
                  Rp {subtotal.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--charcoal)] opacity-80">Shipping</span>
                <span className="text-[var(--charcoal)]">
                  Rp {shipping.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--beige)]">
                <span className="text-[var(--charcoal)]">Total</span>
                <span className="text-[var(--sage-green-dark)]">
                  Rp {total.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-[var(--sage-green)] text-white py-4 rounded-full shadow-lg hover:bg-[var(--sage-green-dark)] transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
