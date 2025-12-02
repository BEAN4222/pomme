import { Heart, Minus, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FavoriteItem {
  id: number;
  name: string;
  price: number;
  reviews: number;
  image?: string;
}

interface FavoritesPageProps {
  items: FavoriteItem[];
  onToggleFavorite: (id: number) => void;
  onAddToCart: (id: number, quantity: number) => void;
}

export function FavoritesPage({ items, onToggleFavorite, onAddToCart }: FavoritesPageProps) {
  const quantities: Record<number, number> = {};
  
  const handleQuantityChange = (id: number, delta: number) => {
    quantities[id] = Math.max(1, (quantities[id] || 1) + delta);
  };

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-center text-gray-700 mb-8">My favorites</h1>
        
        {items.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No favorites yet</p>
        ) : (
          <div className="space-y-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 items-start">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                  {item.image ? (
                    <ImageWithFallback 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-400">No image</span>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gray-300">★</span>
                    ))}
                    <span className="text-sm text-gray-500 ml-2">{item.reviews} Reviews</span>
                  </div>
                  <h3 className="text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-gray-700 mb-1">€{item.price.toFixed(2)}</p>
                  <p className="text-xs text-gray-400">Taxes included.</p>
                </div>
                
                <div className="flex flex-col items-end gap-3">
                  <button 
                    onClick={() => onToggleFavorite(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-200 rounded px-3 py-2">
                      <button 
                        onClick={() => handleQuantityChange(item.id, -1)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center">1</span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, 1)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <button 
                      onClick={() => onAddToCart(item.id, quantities[item.id] || 1)}
                      className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors text-sm whitespace-nowrap"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="flex justify-center pt-4">
              <button className="px-8 py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
