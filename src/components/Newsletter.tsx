import { Instagram, Music } from 'lucide-react';

export function Newsletter() {
  return (
    <div className="bg-gray-200 py-12 px-4">
      <div className="max-w-md mx-auto text-center">
        <h2 className="text-gray-700 mb-2">Subscribe for 10% off</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Join our email list for exclusive offers and the latest news
        </p>
        
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 bg-gray-300 rounded-md mb-6"
        />
        
        <div className="flex justify-center gap-6 mb-6">
          <button className="hover:opacity-70 transition-opacity">
            <Instagram className="w-6 h-6 text-gray-600" />
          </button>
          <button className="hover:opacity-70 transition-opacity">
            <Music className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
