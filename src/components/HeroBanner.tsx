import { Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroBannerProps {
  image?: string;
}

export function HeroBanner({ image }: HeroBannerProps) {
  return (
    <div className="w-full bg-gray-200 aspect-[16/7] md:aspect-[21/6] flex items-center justify-center">
      {image ? (
        <ImageWithFallback 
          src={image} 
          alt="Hero banner"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="bg-gray-300 p-4 rounded">
          <ImageIcon className="w-12 h-12 text-gray-500" />
        </div>
      )}
    </div>
  );
}
