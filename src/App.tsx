import { useState } from "react";
import { Header } from "./components/Header";
import { CategoryNav } from "./components/CategoryNav";
import { HeroBanner } from "./components/HeroBanner";
import { SkinTypeSelector } from "./components/SkinTypeSelector";
import { ProductCard } from "./components/ProductCard";
import { InfoCard } from "./components/InfoCard";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { CartPopover } from "./components/CartPopover";
import { FavoritesPage } from "./components/FavoritesPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { AuthPage } from "./components/AuthPage";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviewCount: number;
  image?: string;
  sale?: boolean;
  description?: string;
  howToUse?: string;
  ingredients?: string;
}

interface CartItem extends Product {
  quantity: number;
}

type Page =
  | "home"
  | "favorites"
  | "checkout"
  | "product-detail"
  | "auth";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedProductId, setSelectedProductId] = useState<
    number | null
  >(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Set<number>>(
    new Set(),
  );

  // 샘플 제품 데이터
  const products: Product[] = Array(8)
    .fill(null)
    .map((_, i) => ({
      id: i + 1,
      name: "Product name",
      brand: "Brand name",
      price: 25.0,
      rating: 4,
      reviewCount: 10,
      sale: i === 0,
      description:
        "A rich, gentle foaming cleanser made to deliver both nourishment and refreshment for inflamed skin. With the ideal pH level of 5, it efficiently removes makeup and impurities without stripping the skin.",
      howToUse:
        "Apply a small amount to wet face and gently massage in circular motions. Rinse thoroughly with lukewarm water.",
      ingredients:
        "Water, Glycerin, Sodium Cocoyl Isethionate, Coconut Acid, etc.",
    }));

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const addToCart = (
    productId: number,
    quantity: number = 1,
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === productId,
      );
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (
    productId: number,
    quantity: number,
  ) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) =>
      prev.filter((item) => item.id !== productId),
    );
  };

  const favoriteProducts = products.filter((p) =>
    favorites.has(p.id),
  );

  const handleFavoritesClick = () => {
    setCurrentPage("favorites");
  };

  const handleCheckout = () => {
    setCurrentPage("checkout");
  };

  const handleProductClick = (productId: number) => {
    setSelectedProductId(productId);
    setCurrentPage("product-detail");
  };

  const handleBackToHome = () => {
    setCurrentPage("home");
  };

  const handleAuthClick = () => {
    setCurrentPage("auth");
  };

  // Checkout Page
  if (currentPage === "checkout") {
    return (
      <CheckoutPage
        cartItems={cart}
        onBack={handleBackToHome}
        onCartClick={() => setCartOpen(true)}
        onFavoritesClick={handleFavoritesClick}
        onUserClick={handleAuthClick}
        cartItemCount={cart.length}
      />
    );
  }

  // Product Detail Page
  if (currentPage === "product-detail" && selectedProductId) {
    const product = products.find(
      (p) => p.id === selectedProductId,
    );
    if (!product) {
      setCurrentPage("home");
      return null;
    }

    return (
      <ProductDetailPage
        product={product}
        isFavorite={favorites.has(product.id)}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
        onBack={handleBackToHome}
        onFavoritesClick={handleFavoritesClick}
        onUserClick={handleAuthClick}
        cartItemCount={cart.length}
        cartOpen={cartOpen}
        onCartOpenChange={setCartOpen}
        cartItems={cart}
        onUpdateCartQuantity={updateCartQuantity}
        onRemoveFromCart={removeFromCart}
        onCheckout={handleCheckout}
      />
    );
  }

  // Favorites Page
  if (currentPage === "favorites") {
    return (
      <div className="min-h-screen bg-white">
        <Header
          onFavoritesClick={handleFavoritesClick}
          onBrandClick={handleBackToHome}
          onUserClick={handleAuthClick}
          cartItemCount={cart.length}
          cartOpen={cartOpen}
          onCartOpenChange={setCartOpen}
          cartItems={cart}
          onUpdateCartQuantity={updateCartQuantity}
          onRemoveFromCart={removeFromCart}
          onCheckout={handleCheckout}
        />
        <CategoryNav onCategoryClick={() => {}} />

        <FavoritesPage
          items={favoriteProducts.map((p) => ({
            ...p,
            reviews: 10,
          }))}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
        />

        <div className="mt-8">
          <Newsletter />
          <Footer />
        </div>
      </div>
    );
  }

  // Auth Page
  if (currentPage === "auth") {
    return (
      <AuthPage
        onClose={handleBackToHome}
        onBack={handleBackToHome}
        onFavoritesClick={handleFavoritesClick}
        cartItemCount={cart.length}
        cartOpen={cartOpen}
        onCartOpenChange={setCartOpen}
        cartItems={cart}
        onUpdateCartQuantity={updateCartQuantity}
        onRemoveFromCart={removeFromCart}
        onCheckout={handleCheckout}
      />
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-white">
      <Header
        onFavoritesClick={handleFavoritesClick}
        onBrandClick={handleBackToHome}
        onUserClick={handleAuthClick}
        cartItemCount={cart.length}
        cartOpen={cartOpen}
        onCartOpenChange={setCartOpen}
        cartItems={cart}
        onUpdateCartQuantity={updateCartQuantity}
        onRemoveFromCart={removeFromCart}
        onCheckout={handleCheckout}
      />
      <CategoryNav onCategoryClick={() => {}} />

      {/* Hero Banner */}
      <HeroBanner />

      {/* Skin Type Selector */}
      <SkinTypeSelector />

      {/* Sales Section */}
      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-gray-700 mb-6">
            Sales
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={`€${product.price.toFixed(2)}`}
                rating={product.rating}
                sale={product.sale}
                isFavorite={favorites.has(product.id)}
                onToggleFavorite={toggleFavorite}
                onClick={handleProductClick}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <button className="px-8 py-3 bg-gray-300 rounded-md hover:bg-gray-400 transition-colors">
              View all the products
            </button>
          </div>
        </div>
      </section>

      {/* Info Cards Carousel */}
      <section className="py-8 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <InfoCard title="Skincare Guide" />
              <InfoCard title="Korean brands" />
            </div>

            <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />
    </div>
  );
}