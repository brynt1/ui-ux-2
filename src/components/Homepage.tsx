import { Search, Leaf, ShoppingBag, User } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomepageProps {
  onNavigate: (screen: string, productId?: string) => void;
}

const categories = [
  { name: 'Home & Living', icon: '🏡' },
  { name: 'Fashion', icon: '👕' },
  { name: 'Beauty', icon: '✨' },
  { name: 'Food', icon: '🍃' },
];

const products = [
  {
    id: '1',
    name: 'Bamboo Utensil Set',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1605615016732-03add3ee505d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW1ib28lMjBwcm9kdWN0cyUyMG5hdHVyYWx8ZW58MXx8fHwxNzY0NjAwMDU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home & Living',
  },
  {
    id: '2',
    name: 'Handmade Ceramic Bowl',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1760764541302-e3955fbc6b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNlcmFtaWMlMjBwb3R0ZXJ5fGVufDF8fHx8MTc2NDYyNjQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home & Living',
  },
  {
    id: '3',
    name: 'Organic Cotton Tote Bag',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1712842959473-9a7235e5810c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwYmFnfGVufDF8fHx8MTc2NDY2OTU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Fashion',
  },
  {
    id: '4',
    name: 'Natural Skincare Set',
    price: 175000,
    image: 'https://images.unsplash.com/photo-1651740896477-467ea46b4fe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjQ1NjE2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Beauty',
  },
  {
    id: '5',
    name: 'Eco-Friendly Water Bottle',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1650964336599-a6b32f916378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGVjbyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2NDY2MzUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home & Living',
  },
  {
    id: '6',
    name: 'Reusable Food Wraps',
    price: 55000,
    image: 'https://images.unsplash.com/photo-1650964336599-a6b32f916378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGVjbyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2NDY2MzUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home & Living',
  },
];

export function Homepage({ onNavigate }: HomepageProps) {
  return (
    <div className="min-h-screen bg-[var(--off-white)] pb-20">
      {/* Header */}
      <div className="bg-[var(--sage-green)] px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-white" />
            <h1 className="text-white">Alam Lestari</h1>
          </div>
          <User className="w-6 h-6 text-white" />
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--charcoal)] opacity-50" />
          <input
            type="text"
            placeholder="Search eco-friendly products..."
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white/95 backdrop-blur-sm border-none outline-none"
          />
        </div>
      </div>

      {/* Banner */}
      <div className="px-6 mt-6">
        <div className="relative h-40 rounded-2xl overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1600606154131-7e2f9183e60c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMG1hcmtldHBsYWNlJTIwYmFubmVyfGVufDF8fHx8MTc2NDY2OTU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Sustainable Living"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--sage-green-dark)]/80 to-transparent flex items-center px-6">
            <div>
              <h2 className="text-white mb-2">Shop Sustainably</h2>
              <p className="text-white/90">Support local artisans</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3>Categories</h3>
          <button
            onClick={() => onNavigate('explore')}
            className="text-[var(--sage-green-dark)]"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onNavigate('explore')}
              className="flex flex-col items-center gap-2 p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[var(--beige-light)] rounded-full flex items-center justify-center">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <span className="text-xs text-center text-[var(--charcoal)]">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-6 mt-8">
        <h3 className="mb-4">Featured Products</h3>
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => onNavigate('product', product.id)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow text-left"
            >
              <div className="aspect-square bg-[var(--beige-light)] relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3">
                <h4 className="text-[var(--charcoal)] mb-1 line-clamp-2">
                  {product.name}
                </h4>
                <p className="text-[var(--sage-green-dark)]">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--beige)] px-6 py-4">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <button className="flex flex-col items-center gap-1">
            <Leaf className="w-6 h-6 text-[var(--sage-green)]" />
            <span className="text-xs text-[var(--sage-green)]">Home</span>
          </button>
          <button
            onClick={() => onNavigate('explore')}
            className="flex flex-col items-center gap-1"
          >
            <Search className="w-6 h-6 text-[var(--charcoal)] opacity-40" />
            <span className="text-xs text-[var(--charcoal)] opacity-40">Explore</span>
          </button>
          <button
            onClick={() => onNavigate('cart')}
            className="flex flex-col items-center gap-1"
          >
            <ShoppingBag className="w-6 h-6 text-[var(--charcoal)] opacity-40" />
            <span className="text-xs text-[var(--charcoal)] opacity-40">Cart</span>
          </button>
          <button className="flex flex-col items-center gap-1">
            <User className="w-6 h-6 text-[var(--charcoal)] opacity-40" />
            <span className="text-xs text-[var(--charcoal)] opacity-40">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
