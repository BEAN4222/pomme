import { useState } from 'react';
import { Header } from './Header';
import { CategoryNav } from './CategoryNav';
import { Newsletter } from './Newsletter';
import { Footer } from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CheckoutPageProps {
  cartItems: CartItem[];
  onBack: () => void;
  onCartClick: () => void;
  onFavoritesClick: () => void;
  onUserClick?: () => void;
  cartItemCount: number;
}

export function CheckoutPage({ 
  cartItems, 
  onBack,
  onCartClick,
  onFavoritesClick,
  onUserClick,
  cartItemCount
}: CheckoutPageProps) {
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'paypal' | 'apple'>('credit');
  const [billingAddress, setBillingAddress] = useState<'same' | 'different'>('same');
  const [promoCode, setPromoCode] = useState('');
  
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onCartClick={onCartClick}
        onFavoritesClick={onFavoritesClick}
        onBrandClick={onBack}
        onUserClick={onUserClick}
        cartItemCount={cartItemCount}
      />
      <CategoryNav onCategoryClick={() => {}} />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-center text-gray-700 mb-8">Express check out</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="space-y-6">
            {/* Express Checkout Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors">
                G Pay
              </button>
              <button className="flex-1 py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors">
                PayPal
              </button>
              <button className="flex-1 py-3 bg-gray-300 rounded hover:bg-gray-400 transition-colors">
                Apple Pay
              </button>
            </div>
            
            <div className="text-center text-gray-500">or</div>
            
            {/* Contact */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-gray-700">Contact</h3>
                <button className="text-sm text-gray-600 hover:text-gray-800">Sign in</button>
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 bg-gray-200 rounded mb-2"
              />
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="rounded" />
                Email me with news and offers
              </label>
            </div>
            
            {/* Delivery */}
            <div>
              <h3 className="text-gray-700 mb-3">Delivery</h3>
              <select className="w-full px-4 py-3 bg-gray-200 rounded mb-3">
                <option>Country/Region</option>
                <option>France</option>
                <option>United States</option>
              </select>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="First name"
                  className="px-4 py-3 bg-gray-200 rounded"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="px-4 py-3 bg-gray-200 rounded"
                />
              </div>
              
              <input
                type="text"
                placeholder="Address"
                className="w-full px-4 py-3 bg-gray-200 rounded mb-3"
              />
              
              <input
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full px-4 py-3 bg-gray-200 rounded mb-3"
              />
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input
                  type="text"
                  placeholder="Postal code"
                  className="px-4 py-3 bg-gray-200 rounded"
                />
                <input
                  type="text"
                  placeholder="City"
                  className="px-4 py-3 bg-gray-200 rounded"
                />
              </div>
              
              <input
                type="tel"
                placeholder="Phone number"
                className="w-full px-4 py-3 bg-gray-200 rounded"
              />
            </div>
            
            {/* Shipping methods */}
            <div>
              <h3 className="text-gray-700 mb-3">Shipping methods</h3>
              <div className="bg-gray-200 px-4 py-3 rounded text-sm text-gray-600 text-center">
                Enter your shipping address to view available shipping methods
              </div>
            </div>
            
            {/* Payment */}
            <div>
              <h3 className="text-gray-700 mb-2">Payment</h3>
              <p className="text-sm text-gray-600 mb-3">All transactions are secure and encrypted</p>
              
              <div className="space-y-2">
                <label className="flex items-center gap-3 bg-gray-200 px-4 py-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="credit"
                    checked={paymentMethod === 'credit'}
                    onChange={() => setPaymentMethod('credit')}
                  />
                  <span className="text-gray-700">Credit Card</span>
                </label>
                
                <label className="flex items-center gap-3 bg-gray-200 px-4 py-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                  />
                  <span className="text-gray-700">PayPal</span>
                </label>
                
                <label className="flex items-center gap-3 bg-gray-200 px-4 py-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="apple"
                    checked={paymentMethod === 'apple'}
                    onChange={() => setPaymentMethod('apple')}
                  />
                  <span className="text-gray-700">Apple Pay</span>
                </label>
              </div>
            </div>
            
            {/* Billing Address */}
            <div>
              <h3 className="text-gray-700 mb-3">Billing Address</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 bg-gray-200 px-4 py-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="billing"
                    value="same"
                    checked={billingAddress === 'same'}
                    onChange={() => setBillingAddress('same')}
                  />
                  <span className="text-gray-700">Same as shipping address</span>
                </label>
                
                <label className="flex items-center gap-3 bg-gray-200 px-4 py-3 rounded cursor-pointer">
                  <input
                    type="radio"
                    name="billing"
                    value="different"
                    checked={billingAddress === 'different'}
                    onChange={() => setBillingAddress('different')}
                  />
                  <span className="text-gray-700">Use a different billing address</span>
                </label>
              </div>
            </div>
            
            {/* Pay Now Button */}
            <button className="w-full py-4 bg-gray-700 text-white rounded hover:bg-gray-800 transition-colors">
              Pay now
            </button>
          </div>
          
          {/* Right Column - Order Summary */}
          <div className="bg-gray-100 p-6 rounded-lg h-fit lg:sticky lg:top-4">
            <h2 className="text-gray-700 mb-4">Order summary</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gray-300 rounded flex items-center justify-center">
                      {item.image ? (
                        <ImageWithFallback 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <span className="text-xs text-gray-500">No img</span>
                      )}
                    </div>
                    <span className="absolute -top-2 -right-2 bg-gray-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-gray-400 text-xs">★</span>
                      ))}
                      <span className="text-xs text-gray-500 ml-1">- 0 reviews</span>
                    </div>
                    <h4 className="text-sm text-gray-700">{item.name}</h4>
                    <p className="text-xs text-gray-500">€{item.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-400">Taxes included.</p>
                  </div>
                  
                  <div className="text-sm text-gray-700">
                    €{(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Promo Code */}
            <div className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Code promo"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3 py-2 bg-gray-300 rounded"
                />
                <button className="px-4 py-2 bg-gray-400 rounded hover:bg-gray-500 transition-colors">
                  Apply
                </button>
              </div>
            </div>
            
            {/* Totals */}
            <div className="space-y-2 border-t border-gray-300 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-700">€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-500 text-xs">Enter shipping address</span>
              </div>
              <div className="flex justify-between border-t border-gray-300 pt-2">
                <span className="text-gray-700">Total</span>
                <span className="text-gray-700">€{total.toFixed(2)}</span>
              </div>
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