import { Leaf, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/50 mt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Leaf size={16} />
            <span className="text-sm">Linh's Skincare Blog © 2026</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-4 opacity-70">
          Blog cá nhân chia sẻ kinh nghiệm skincare. Một số link có thể là affiliate link — mình nhận hoa hồng nhỏ nếu bạn mua qua link, nhưng không ảnh hưởng đến giá sản phẩm nhé!
        </p>
      </div>
    </footer>
  );
}
