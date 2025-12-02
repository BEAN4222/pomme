import { Heart, Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  id?: number;
  name?: string;
  price?: string;
  rating?: number;
  image?: string;
  sale?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (id: number) => void;
  onClick?: (id: number) => void;
}

export function ProductCard({ 
  id = 0,
  name = "Product name", 
  price = "€00,00",
  rating = 0,
  image,
  sale = false,
  isFavorite = false,
  onToggleFavorite,
  onClick
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden">
      <div 
        className="relative bg-gray-200 aspect-square flex items-center justify-center cursor-pointer"
        onClick={() => onClick?.(id)}
      >
        {sale && (
          <span className="absolute top-2 left-2 bg-gray-400 text-white px-2 py-1 rounded text-xs">
            Sale
          </span>
        )}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite?.(id);
          }}
          className="absolute top-2 right-2 p-1 hover:opacity-70 transition-opacity"
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
          />
        </button>
        
        {image ? (
          <ImageWithFallback 
            src={image} 
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full">
            <div className="bg-gray-300 p-3 rounded">
              <ImageIcon className="w-8 h-8 text-gray-500" />
            </div>
          </div>
        )}
      </div>
      
      <div className="p-3 text-center">
        <h3 className="text-gray-800 mb-1">{name}</h3>
        <div className="flex justify-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-gray-400">★</span>
          ))}
        </div>
        <p className="text-gray-600">{price}</p>
      </div>
    </div>
  );
}
