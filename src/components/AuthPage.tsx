import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Header } from "./Header";
import { CategoryNav } from "./CategoryNav";
import { Newsletter } from "./Newsletter";
import { Footer } from "./Footer";

interface AuthPageProps {
  onClose: () => void;
  onBack: () => void;
  onFavoritesClick: () => void;
  cartItemCount: number;
  // Cart props
  cartOpen: boolean;
  onCartOpenChange: (open: boolean) => void;
  cartItems: { id: number; name: string; price: number; quantity: number; image?: string }[];
  onUpdateCartQuantity: (id: number, quantity: number) => void;
  onRemoveFromCart: (id: number) => void;
  onCheckout: () => void;
}

export function AuthPage({ 
  onClose, 
  onBack, 
  onFavoritesClick, 
  cartItemCount,
  cartOpen,
  onCartOpenChange,
  cartItems,
  onUpdateCartQuantity,
  onRemoveFromCart,
  onCheckout
}: AuthPageProps) {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    birthday: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle authentication logic here
    console.log("Form submitted:", formData);
    onClose();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        onFavoritesClick={onFavoritesClick}
        onBrandClick={onBack}
        onUserClick={() => {}}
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left side - Image */}
          <div className="w-full max-w-xs mx-auto aspect-[3/4] bg-gray-200 rounded-lg flex items-center justify-center">
            <ImageWithFallback
              src=""
              alt="Brand promotion"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right side - Auth Form */}
          <div className="w-full max-w-md mx-auto">
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                  activeTab === "login"
                    ? "bg-gray-400 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab("signup")}
                className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                  activeTab === "signup"
                    ? "bg-gray-400 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Sign up
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === "signup" && (
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-200 rounded-md placeholder:text-gray-700"
                  required
                />
              )}

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-200 rounded-md placeholder:text-gray-700"
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-200 rounded-md placeholder:text-gray-700"
                required
              />

              {activeTab === "signup" && (
                <input
                  type="text"
                  name="birthday"
                  placeholder="Birthday                    DD/MM/YYYY"
                  value={formData.birthday}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-200 rounded-md placeholder:text-gray-700"
                />
              )}

              {activeTab === "login" && (
                <div className="text-right">
                  <button
                    type="button"
                    className="text-sm text-gray-600 underline hover:text-gray-800"
                  >
                    Forgot password
                  </button>
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="w-2/3 py-3 bg-gray-400 text-white rounded-md hover:bg-gray-500 transition-colors mt-6"
                >
                  {activeTab === "login" ? "Sign in" : "Create"}
                </button>
              </div>

              {activeTab === "signup" && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={onBack}
                    className="text-sm text-gray-600 underline hover:text-gray-800"
                  >
                    Continue as a guest
                  </button>
                </div>
              )}
            </form>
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