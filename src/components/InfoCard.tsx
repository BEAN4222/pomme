import { Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface InfoCardProps {
  title: string;
  image?: string;
}

export function InfoCard({ title, image }: InfoCardProps) {
  return (
    <div className="bg-gray-200 rounded-lg overflow-hidden">
      <div className="aspect-[4/3] flex items-center justify-center">
        {image ? (
          <ImageWithFallback 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="bg-gray-300 p-4 rounded">
            <ImageIcon className="w-10 h-10 text-gray-500" />
          </div>
        )}
      </div>
      <div className="p-4 text-center">
        <h3 className="text-gray-600">{title}</h3>
      </div>
    </div>
  );
}
