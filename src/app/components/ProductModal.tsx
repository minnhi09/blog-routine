import { X, Star, CheckCircle, XCircle, ExternalLink } from 'lucide-react';
import { Button } from './Button';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    image: string;
    price: string;
    skinTypes: string[];
    ingredients: string[];
    pros: string[];
    cons: string[];
    shopeeLink: string;
  };
}

export function ProductModal({ isOpen, onClose, product }: ProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3">
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-xl shadow-sm"
              />
            </div>
            <div className="flex-1 space-y-4">
              <h2 className="text-2xl font-semibold">{product.name}</h2>
              <p className="text-2xl font-bold text-primary">{product.price}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Star className="text-primary" size={20} />
                Phù hợp với loại da
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.skinTypes.map((type, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Thành phần chính</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {product.ingredients.map((ingredient, index) => (
                  <li key={index}>• {ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle className="text-green-500" size={20} />
                Ưu điểm
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {product.pros.map((pro, index) => (
                  <li key={index}>• {pro}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <XCircle className="text-orange-500" size={20} />
                Nhược điểm
              </h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {product.cons.map((con, index) => (
                  <li key={index}>• {con}</li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href={product.shopeeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button className="w-full flex items-center justify-center gap-2">
              Mua trên Shopee
              <ExternalLink size={18} />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
