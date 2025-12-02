import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface CategoryNavProps {
  onCategoryClick?: (category: string, subcategory?: string) => void;
}

export function CategoryNav({ onCategoryClick }: CategoryNavProps) {
  const categories = ['Skincare', 'Brands', 'Sale', 'Concern', "Brand's choice"];
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const skincareSubcategories = [
    'Cleansers',
    'Serums',
    'Toners',
    'Moisturisers',
    'Sunscreen',
    'Eyes pads',
    'Sheet masks'
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (category: string) => {
    if (category === 'Skincare') {
      setOpenDropdown(openDropdown === 'Skincare' ? null : 'Skincare');
    } else {
      setOpenDropdown(null);
      onCategoryClick?.(category);
    }
  };

  return (
    <nav className="bg-gray-100 px-4 py-4 relative z-50" ref={dropdownRef}>
      <div className="max-w-5xl mx-auto overflow-visible">
  	<div className="flex gap-4 flex-wrap md:justify-center">
          {categories.map((category) => (
            <div key={category} className="relative">
              <button
                onClick={() => handleCategoryClick(category)}
                className="px-4 py-2 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors whitespace-nowrap flex items-center gap-1"
              >
                {category}
                {category === 'Skincare' && (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              
              {category === 'Skincare' && openDropdown === 'Skincare' && (
                <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-lg py-2 min-w-[160px] z-[9999]">
                  {skincareSubcategories.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => {
                        onCategoryClick?.(category, sub);
                        setOpenDropdown(null);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}