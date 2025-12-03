import { useState } from 'react';
import { Homepage } from './components/Homepage';
import { ProductDetail } from './components/ProductDetail';
import { Explore } from './components/Explore';
import { Cart } from './components/Cart';
import { Success } from './components/Success';

type Screen = 'home' | 'product' | 'explore' | 'cart' | 'success';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('1');

  const handleNavigate = (screen: string, productId?: string) => {
    setCurrentScreen(screen as Screen);
    if (productId) {
      setSelectedProductId(productId);
    }
  };

  const handleAddToCart = () => {
    // In a real app, this would add the item to a cart state/context
    console.log('Added to cart');
  };

  return (
    <div className="max-w-[390px] mx-auto bg-[var(--off-white)] min-h-screen shadow-2xl">
      {currentScreen === 'home' && <Homepage onNavigate={handleNavigate} />}
      {currentScreen === 'product' && (
        <ProductDetail
          onNavigate={handleNavigate}
          onAddToCart={handleAddToCart}
          productId={selectedProductId}
        />
      )}
      {currentScreen === 'explore' && <Explore onNavigate={handleNavigate} />}
      {currentScreen === 'cart' && <Cart onNavigate={handleNavigate} />}
      {currentScreen === 'success' && <Success onNavigate={handleNavigate} />}
    </div>
  );
}
