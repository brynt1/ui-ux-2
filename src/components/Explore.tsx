import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

interface ExploreProps {
  onNavigate: (screen: string, productId?: string) => void;
}

const categories = [
  {
    id: 'home',
    name: 'Home & Living',
    icon: '🏡',
    count: 234,
    color: 'var(--sage-green-light)',
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: '👕',
    count: 189,
    color: 'var(--beige)',
  },
  {
    id: 'beauty',
    name: 'Beauty & Care',
    icon: '✨',
    count: 156,
    color: 'var(--earth-terracotta)',
  },
  {
    id: 'food',
    name: 'Food & Beverage',
    icon: '🍃',
    count: 98,
    color: 'var(--sage-green-light)',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: '💍',
    count: 145,
    color: 'var(--beige)',
  },
  {
    id: 'kids',
    name: 'Kids & Baby',
    icon: '🧸',
    count: 87,
    color: 'var(--earth-terracotta)',
  },
];

const filters = [
  { id: 'price', name: 'Price Range', options: ['Under 50k', '50k-100k', '100k-200k', 'Above 200k'] },
  { id: 'material', name: 'Material', options: ['Bamboo', 'Ceramic', 'Cotton', 'Wood', 'Glass'] },
  { id: 'location', name: 'Location', options: ['Bali', 'Yogyakarta', 'Bandung', 'Jakarta'] },
  { id: 'certification', name: 'Certification', options: ['Fair Trade', 'Organic', 'Vegan', 'Zero Waste'] },
];

export function Explore({ onNavigate }: ExploreProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

  const toggleFilter = (filterId: string, option: string) => {
    setSelectedFilters((prev) => {
      const current = prev[filterId] || [];
      const updated = current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [filterId]: updated };
    });
  };

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <div className="min-h-screen bg-[var(--off-white)] pb-6">
      {/* Header */}
      <div className="bg-[var(--sage-green)] px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => onNavigate('home')}>
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white">Explore</h2>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
            {activeFilterCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--earth-terracotta)] rounded-full flex items-center justify-center">
                <span className="text-xs text-white">{activeFilterCount}</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white mx-6 mt-4 rounded-2xl shadow-lg p-4 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h4>Filters</h4>
            <button
              onClick={() => setSelectedFilters({})}
              className="text-[var(--sage-green-dark)]"
            >
              Clear all
            </button>
          </div>

          {filters.map((filter) => (
            <div key={filter.id} className="mb-4 pb-4 border-b border-[var(--beige)] last:border-0">
              <p className="mb-2 text-[var(--charcoal)] opacity-80">{filter.name}</p>
              <div className="flex flex-wrap gap-2">
                {filter.options.map((option) => {
                  const isSelected = selectedFilters[filter.id]?.includes(option);
                  return (
                    <button
                      key={option}
                      onClick={() => toggleFilter(filter.id, option)}
                      className={`px-3 py-1.5 rounded-full border transition-colors ${
                        isSelected
                          ? 'bg-[var(--sage-green)] text-white border-[var(--sage-green)]'
                          : 'bg-white text-[var(--charcoal)] border-[var(--beige)]'
                      }`}
                    >
                      <span className="text-xs">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            onClick={() => setShowFilters(false)}
            className="w-full bg-[var(--sage-green)] text-white py-3 rounded-full mt-2"
          >
            Apply Filters
          </button>
        </div>
      )}

      {/* Categories */}
      <div className="px-6 mt-6">
        <h3 className="mb-4">All Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onNavigate('home')}
              className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4 text-left"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: category.color }}
              >
                <span className="text-3xl">{category.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-[var(--charcoal)] mb-1">{category.name}</h4>
                <p className="text-[var(--charcoal)] opacity-60">
                  {category.count} products
                </p>
              </div>
              <div className="text-[var(--sage-green-dark)]">→</div>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="px-6 mt-8">
        <h3 className="mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {['Eco-Friendly', 'Handmade', 'Vegan', 'Zero Waste', 'Fair Trade', 'Organic'].map(
            (tag) => (
              <button
                key={tag}
                className="px-4 py-2 bg-[var(--beige-light)] rounded-full text-[var(--charcoal)] hover:bg-[var(--beige)] transition-colors"
              >
                <span className="text-xs">{tag}</span>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
