import { useState } from 'react';
import { Header } from './Header';
import { CategoryNav } from './CategoryNav';
import { Newsletter } from './Newsletter';
import { Footer } from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Minus, Plus, Image as ImageIcon } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviewCount: number;
  images?: string[];
  description?: string;
  howToUse?: string;
  ingredients?: string;
  reviews?: Review[];
}

interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  image?: string;
}

interface ProductDetailPageProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (id: number, quantity: number) => void;
  onBack: () => void;
  onFavoritesClick: () => void;
  onUserClick?: () => void;
  cartItemCount: number;
  // Cart props
  cartOpen: boolean;
  onCartOpenChange: (open: boolean) => void;
  cartItems: { id: number; name: string; price: number; quantity: number; image?: string }[];
  onUpdateCartQuantity: (id: number, quantity: number) => void;
  onRemoveFromCart: (id: number) => void;
  onCheckout: () => void;
}

type Tab = 'description' | 'howToUse' | 'ingredients';

export function ProductDetailPage({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onBack,
  onFavoritesClick,
  onUserClick,
  cartItemCount,
  cartOpen,
  onCartOpenChange,
  cartItems,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onCheckout
}: ProductDetailPageProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('description');
  
  const images = product.images || [];
  const hasImages = images.length > 0;
  
  const defaultDescription = "A rich, gentle foaming cleanser made to deliver both nourishment and refreshment for inflamed skin. With the ideal pH level of 5, it efficiently removes makeup and impurities without stripping the skin. Rich foaming bubbles control sebum production and effectively clean clogged pores without causing irritation.";
  const defaultHowToUse = "Apply a small amount to wet face and gently massage in circular motions. Rinse thoroughly with lukewarm water. Use morning and evening for best results.";
  const defaultIngredients = "Water, Glycerin, Sodium Cocoyl Isethionate, Coconut Acid, Sodium Methyl Cocoyl Taurate, Potassium Cocoyl Glycinate, etc.";
  
  const reviews: Review[] = product.reviews || [
    {
      id: 1,
      author: "Client's name",
      rating: 5,
      comment: "Review of the product"
    },
    {
      id: 2,
      author: "Client's name",
      rating: 5,
      comment: "Review of the product"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onFavoritesClick={onFavoritesClick}
        onBrandClick={onBack}
        onUserClick={onUserClick}
        cartItemCount={cartItemCount}
        cartOpen={cartOpen}
        onCartOpenChange={onCartOpenChange}
        cartItems={cartItems}
        onUpdateCartQuantity={onUpdateCartQuantity}
        onRemoveFromCart={onRemoveFromCart}
        onCheckout={onCheckout}
      />
      <CategoryNav onCategoryClick={() => {}} />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Left - Images */}
          <div>
            {/* Main Image */}
            <div className="bg-gray-200 aspect-square rounded-lg mb-4 flex items-center justify-center">
              {hasImages ? (
                <ImageWithFallback 
                  src={images[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="bg-gray-300 p-4 rounded">
                  <ImageIcon className="w-12 h-12 text-gray-500" />
                </div>
              )}
            </div>
            
            {/* Reviews Summary */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < product.rating ? "text-gray-600" : "text-gray-300"}>★</span>
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.reviewCount} Reviews)</span>
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-4">
              {[0, 1, 2].map((index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`bg-gray-200 aspect-square rounded-lg flex items-center justify-center hover:ring-2 hover:ring-gray-400 transition-all ${
                    selectedImageIndex === index ? 'ring-2 ring-gray-600' : ''
                  }`}
                >
                  {hasImages && images[index] ? (
                    <ImageWithFallback 
                      src={images[index]}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="bg-gray-300 p-2 rounded">
                      <ImageIcon className="w-6 h-6 text-gray-500" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
          
          {/* Right - Product Info */}
          <div>
            <p className="text-gray-600 mb-2">{product.brand}</p>
            <h1 className="text-gray-800 mb-2">{product.name}</h1>
            <p className="text-gray-700 mb-1">€{product.price.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mb-6">Taxes included.</p>
            
            <div className="flex gap-3 mb-6">
              <button 
                onClick={() => onAddToCart(product.id, quantity)}
                className="flex-1 py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Add to cart
              </button>
              
              <div className="flex items-center gap-2 bg-gray-200 rounded px-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={() => onToggleFavorite(product.id)}
                className="p-3 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
              >
                <Heart 
                  className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                />
              </button>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-2 mb-6">
            <button
              onClick={() => setActiveTab('description')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'description' 
                  ? 'bg-gray-400 text-gray-800' 
                  : 'bg-gray-300 text-gray-600 hover:bg-gray-350'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('howToUse')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'howToUse' 
                  ? 'bg-gray-400 text-gray-800' 
                  : 'bg-gray-300 text-gray-600 hover:bg-gray-350'
              }`}
            >
              How to use
            </button>
            <button
              onClick={() => setActiveTab('ingredients')}
              className={`px-6 py-2 rounded-full transition-colors ${
                activeTab === 'ingredients' 
                  ? 'bg-gray-400 text-gray-800' 
                  : 'bg-gray-300 text-gray-600 hover:bg-gray-350'
              }`}
            >
              Ingredients
            </button>
          </div>
          
          {/* Tab Content */}
          <div className="mb-12">
            {activeTab === 'description' && (
              <div>
                <h2 className="text-center text-gray-700 mb-4">Description</h2>
                <p className="text-gray-600 text-center max-w-2xl mx-auto">
                  {product.description || defaultDescription}
                </p>
              </div>
            )}
            
            {activeTab === 'howToUse' && (
              <div>
                <h2 className="text-center text-gray-700 mb-4">How to use</h2>
                <p className="text-gray-600 text-center max-w-2xl mx-auto">
                  {product.howToUse || defaultHowToUse}
                </p>
              </div>
            )}
            
            {activeTab === 'ingredients' && (
              <div>
                <h2 className="text-center text-gray-700 mb-4">Ingredients</h2>
                <p className="text-gray-600 text-center max-w-2xl mx-auto">
                  {product.ingredients || defaultIngredients}
                </p>
              </div>
            )}
          </div>
          
          {/* Reviews */}
          <div>
            <h2 className="text-center text-gray-700 mb-6">Reviews</h2>
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center">
                    {review.image ? (
                      <ImageWithFallback 
                        src={review.image}
                        alt={review.author}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < review.rating ? "text-gray-600" : "text-gray-300"}>★</span>
                      ))}
                      <span className="ml-2 text-gray-700">{review.rating}</span>
                    </div>
                    <h4 className="text-gray-700 mb-1">{review.author}</h4>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-12">
        <Newsletter />
        <Footer />
      </div>
    </div>
  );
}