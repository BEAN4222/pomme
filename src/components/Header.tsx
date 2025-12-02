import { Search, Heart, ShoppingCart, User } from 'lucide-react';
import { CartPopover } from './CartPopover';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface HeaderProps {
  onFavoritesClick: () => void;
  onBrandClick?: () => void;
  onUserClick?: () => void;
  cartItemCount?: number;
  // Cart props
  cartOpen: boolean;
  onCartOpenChange: (open: boolean) => void;
  cartItems: CartItem[];
  onUpdateCartQuantity: (id: number, quantity: number) => void;
  onRemoveFromCart: (id: number) => void;
  onCheckout: () => void;
}

export function Header({ 
  onFavoritesClick, 
  onBrandClick, 
  onUserClick, 
  cartItemCount = 0,
  cartOpen,
  onCartOpenChange,
  cartItems,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onCheckout
}: HeaderProps) {
  return (
    <header className="bg-gray-200 px-4 py-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onUserClick}
            className="hover:opacity-70 transition-opacity"
          >
            <User className="w-5 h-5 text-gray-600" />
          </button>
          <button 
            onClick={onBrandClick}
            className="hover:opacity-70 transition-opacity"
          >
            <h1 className="text-gray-800 text-xl md:text-2xl">Brand name</h1>
          </button>
          <div className="flex items-center gap-3">
            <button 
              onClick={onFavoritesClick}
              className="relative hover:opacity-70 transition-opacity"
            >
              <Heart className="w-5 h-5 text-gray-600" />
            </button>
            
            <CartPopover
              open={cartOpen}
              onOpenChange={onCartOpenChange}
              items={cartItems}
              onUpdateQuantity={onUpdateCartQuantity}
              onRemove={onRemoveFromCart}
              onCheckout={onCheckout}
              trigger={
                <button 
                  className="relative hover:opacity-70 transition-opacity"
                >
                  <ShoppingCart className="w-5 h-5 text-gray-600" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gray-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </button>
              }
            />
            
            <button 
              onClick={onUserClick}
              className="hover:opacity-70 transition-opacity"
            >
              <User className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 bg-gray-300 rounded-md pr-10"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
        </div>
      </div>
    </header>
  );
}
