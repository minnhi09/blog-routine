import { Star } from 'lucide-react';
import { Button } from './Button';

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
  description: string;
  rating: number;
  onViewPrice: () => void;
  onClick?: () => void;
}

export function ProductCard({ 
  image, 
  name, 
  price, 
  description, 
  rating, 
  onViewPrice,
  onClick 
}: ProductCardProps) {
  return (
    <div 
      className="bg-card rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer border border-border"
      onClick={onClick}
    >
      <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-card-foreground line-clamp-2">{name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
            />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-primary">{price}</span>
          <Button 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              onViewPrice();
            }}
          >
            Xem giá
          </Button>
        </div>
      </div>
    </div>
  );
}
