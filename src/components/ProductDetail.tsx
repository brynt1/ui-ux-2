import { ArrowLeft, Heart, ShoppingCart, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface ProductDetailProps {
  onNavigate: (screen: string) => void;
  onAddToCart: () => void;
  productId?: string;
}

const productData: Record<string, any> = {
  '1': {
    name: 'Bamboo Utensil Set',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1605615016732-03add3ee505d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzY0NjAwMDU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Handcrafted bamboo utensil set perfect for daily use. Includes spoon, fork, knife, and chopsticks. Made from sustainably sourced bamboo, this set is biodegradable and eco-friendly. Comes with a reusable carrying pouch.',
    artisan: {
      name: 'Made Suryawan',
      location: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1762712393685-fbe773b97605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0NTkzOTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    rating: 4.8,
    reviews: 127,
  },
  '2': {
    name: 'Handmade Ceramic Bowl',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWMlMjBwb3R0ZXJ5fGVufDF8fHx8MTc2NDYyNjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Beautiful handcrafted ceramic bowl with unique glaze patterns. Each piece is one-of-a-kind, made using traditional pottery techniques passed down through generations. Food-safe and dishwasher friendly.',
    artisan: {
      name: 'Siti Nurhaliza',
      location: 'Yogyakarta, Indonesia',
      image: 'https://images.unsplash.com/photo-1762712393685-fbe773b97605?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwY3JhZnRzbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0NTkzOTE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    },
    rating: 4.9,
    reviews: 89,
  },
};

export function ProductDetail({ onNavigate, onAddToCart, productId = '1' }: ProductDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const product = productData[productId] || productData['1'];

  const handleAddToCart = () => {
    onAddToCart();
    onNavigate('cart');
  };

  return (
    <div className="min-h-screen bg-[var(--off-white)] pb-6">
      {/* Header */}
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 pt-12 pb-6">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
          >
            <ArrowLeft className="w-5 h-5 text-[var(--charcoal)]" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-[var(--charcoal)]'
              }`}
            />
          </button>
        </div>

        {/* Product Image */}
        <div className="w-full h-96 bg-[var(--beige-light)]">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="px-6 mt-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h2 className="text-[var(--charcoal)] mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span className="text-[var(--charcoal)]">{product.rating}</span>
              </div>
              <span className="text-[var(--charcoal)] opacity-60">
                ({product.reviews} reviews)
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[var(--sage-green)] text-white px-4 py-3 rounded-2xl inline-block mb-6">
          <p className="text-lg">Rp {product.price.toLocaleString('id-ID')}</p>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-[var(--charcoal)] mb-3">Description</h3>
          <p className="text-[var(--charcoal)] opacity-80 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Artisan Profile */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <h4 className="text-[var(--charcoal)] mb-3">Meet the Artisan</h4>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[var(--beige-light)]">
              <ImageWithFallback
                src={product.artisan.image}
                alt={product.artisan.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[var(--charcoal)]">{product.artisan.name}</p>
              <p className="text-[var(--charcoal)] opacity-60 text-xs">
                {product.artisan.location}
              </p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="bg-[var(--beige-light)] rounded-2xl p-4 mb-6">
          <h4 className="text-[var(--charcoal)] mb-3">Eco Benefits</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-[var(--charcoal)] opacity-80">
              <span className="text-[var(--sage-green)]">✓</span>
              <span>100% sustainable materials</span>
            </li>
            <li className="flex items-start gap-2 text-[var(--charcoal)] opacity-80">
              <span className="text-[var(--sage-green)]">✓</span>
              <span>Supports local artisans</span>
            </li>
            <li className="flex items-start gap-2 text-[var(--charcoal)] opacity-80">
              <span className="text-[var(--sage-green)]">✓</span>
              <span>Carbon-neutral shipping</span>
            </li>
          </ul>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-[var(--sage-green)] text-white py-4 rounded-full flex items-center justify-center gap-2 shadow-lg hover:bg-[var(--sage-green-dark)] transition-colors"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
