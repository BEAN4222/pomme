import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { X, Minus, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartPopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
  trigger: React.ReactNode;
}

export function CartPopover({ open, onOpenChange, items, onUpdateQuantity, onRemove, onCheckout, trigger }: CartPopoverProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        {trigger}
      </PopoverTrigger>
      <PopoverContent 
        align="end" 
        className="w-[350px] bg-white p-4 shadow-lg rounded-lg z-[9999]"
        sideOffset={8}
      >
        <div className="flex flex-col max-h-[500px]">
          <div className="mb-3">
            <h3 className="text-gray-700">Your cart</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto py-2">
            {items.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                      {item.image ? (
                        <ImageWithFallback 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400 text-xs">No image</span>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-sm text-gray-800">{item.name}</h4>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-gray-300 text-xs">★</span>
                        ))}
                        <span className="text-xs text-gray-400 ml-1">- No reviews</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 bg-gray-200 rounded px-2 py-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="text-gray-600 hover:text-gray-800"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="text-gray-600 hover:text-gray-800"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm">€{item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Taxes included.</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="border-t pt-3 space-y-3 mt-2">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Code promo"
                className="flex-1 px-3 py-2 bg-gray-200 rounded text-sm"
              />
              <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors text-sm">
                Apply
              </button>
            </div>
            
            <button 
              onClick={() => {
                onCheckout();
                onOpenChange(false);
              }}
              className="w-full py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
            >
              Check out
            </button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
