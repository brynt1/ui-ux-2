import { CheckCircle, Home } from 'lucide-react';

interface SuccessProps {
  onNavigate: (screen: string) => void;
}

export function Success({ onNavigate }: SuccessProps) {
  return (
    <div className="min-h-screen bg-[var(--off-white)] flex items-center justify-center px-6">
      <div className="max-w-sm w-full text-center">
        {/* Success Icon */}
        <div className="relative mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-[var(--sage-green)] to-[var(--sage-green-dark)] rounded-full mx-auto flex items-center justify-center shadow-lg">
            <CheckCircle className="w-20 h-20 text-white" strokeWidth={2} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-[var(--sage-green)] rounded-full animate-ping opacity-20"></div>
          </div>
        </div>

        {/* Success Message */}
        <h2 className="text-[var(--charcoal)] mb-3">Payment Successful!</h2>
        <p className="text-[var(--charcoal)] opacity-80 mb-8 leading-relaxed">
          Thank you for supporting sustainable living. Your order has been confirmed and
          will be delivered to you soon.
        </p>

        {/* Order Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8 text-left">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--beige)]">
              <span className="text-[var(--charcoal)] opacity-80">Order Number</span>
              <span className="text-[var(--charcoal)]">#AL-2024-1234</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--beige)]">
              <span className="text-[var(--charcoal)] opacity-80">Date</span>
              <span className="text-[var(--charcoal)]">Dec 2, 2025</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--beige)]">
              <span className="text-[var(--charcoal)] opacity-80">Total Amount</span>
              <span className="text-[var(--sage-green-dark)]">
                Rp 270.000
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--charcoal)] opacity-80">Delivery</span>
              <span className="text-[var(--charcoal)]">3-5 business days</span>
            </div>
          </div>
        </div>

        {/* Environmental Impact */}
        <div className="bg-gradient-to-r from-[var(--sage-green-light)] to-[var(--beige)] rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-3xl">🌱</span>
            <h4 className="text-[var(--charcoal)]">Eco Impact</h4>
          </div>
          <p className="text-[var(--charcoal)] opacity-90 text-sm">
            This purchase saved approximately 2.5kg of CO₂ emissions compared to conventional
            products. Thank you for making a difference!
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-full bg-[var(--sage-green)] text-white py-4 rounded-full flex items-center justify-center gap-2 shadow-lg hover:bg-[var(--sage-green-dark)] transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
          <button className="w-full bg-white text-[var(--sage-green-dark)] py-4 rounded-full border-2 border-[var(--sage-green)] hover:bg-[var(--beige-light)] transition-colors">
            Track Your Order
          </button>
        </div>
      </div>
    </div>
  );
}
