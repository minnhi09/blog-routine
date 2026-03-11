import { Link } from 'react-router';
import { ArrowRight, Star, Heart, Clock, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const featuredReviews = [
    {
      id: 1,
      title: 'Review Cetaphil Gentle Cleanser — sữa rửa mặt "quốc dân" có thật sự tốt?',
      excerpt: 'Mình đã dùng em này suốt 6 tháng qua, hôm nay chia sẻ thật lòng với các bạn. Spoiler: đáng đồng tiền bát gạo!',
      image: 'https://images.unsplash.com/photo-1677725283538-3059b797136e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbnNlciUyMGJvdHRsZSUyMG1pbmltYWx8ZW58MXx8fHwxNzcyODgzNjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '5 tháng 3, 2026',
      readTime: '5 phút đọc',
      tag: 'Review',
    },
    {
      id: 2,
      title: 'Routine 4 bước cho sinh viên — dưới 500k cho cả bộ!',
      excerpt: 'Hồi mới bắt đầu skincare mình cũng hoang mang lắm, nhưng giờ thì đã tìm được combo hoàn hảo rồi. Chia sẻ với mọi người nè.',
      image: 'https://images.unsplash.com/photo-1601408993947-6ef9e7a1ed97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGZsYXRsYXklMjBhZXN0aGV0aWMlMjBwYXN0ZWx8ZW58MXx8fHwxNzcyODg0MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '3 tháng 3, 2026',
      readTime: '8 phút đọc',
      tag: 'Hướng dẫn',
    },
    {
      id: 3,
      title: 'So sánh 3 toner dưới 200k — cái nào đáng mua nhất?',
      excerpt: 'Mình đã thử cả 3 em toner hot nhất cho da dầu, từ Klairs đến Some By Mi. Kết quả bất ngờ!',
      image: 'https://images.unsplash.com/photo-1772023042063-ef4ae9bc6d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b25lciUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc3Mjg4MzY4MHww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '1 tháng 3, 2026',
      readTime: '6 phút đọc',
      tag: 'So sánh',
    },
  ];

  const quickTips = [
    { emoji: '🧴', text: 'Luôn rửa mặt 2 lần/ngày, nhẹ nhàng thôi nhé' },
    { emoji: '☀️', text: 'Kem chống nắng là bước quan trọng nhất, đừng bỏ qua!' },
    { emoji: '💧', text: 'Uống đủ nước cũng là skincare đó nha' },
    { emoji: '😴', text: 'Ngủ đủ giấc, da sẽ cảm ơn bạn' },
  ];

  return (
    <div className="min-h-screen">
      {/* Personal Hero — Blog intro */}
      <section className="py-10 md:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758270705555-015de348a48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBzZWxmaWUlMjBjYXN1YWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzI4ODQzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Linh"
              className="w-20 h-20 rounded-full object-cover border-2 border-primary/30 flex-shrink-0"
            />
            <div className="text-center sm:text-left">
              <h1 className="text-2xl md:text-3xl font-medium text-foreground">
                Xin chào, mình là Linh! 🌿
              </h1>
              <p className="text-muted-foreground mt-2 leading-relaxed">
                Sinh viên năm 3, da hỗn hợp thiên dầu, và đã từng "đốt tiền" vào skincare không đúng cách. 
                Blog này là nơi mình chia sẻ những sản phẩm skincare thật sự tốt mà giá cả phải chăng cho sinh viên mình. 
                Không quảng cáo hoa mỹ, chỉ review thật lòng thôi nha! 💕
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5">
            <p className="text-sm font-medium text-primary mb-3 flex items-center gap-2">
              <Sparkles size={16} />
              Mẹo nhỏ từ mình
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {quickTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-base">{tip.emoji}</span>
                  <p className="text-sm text-muted-foreground">{tip.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="py-8 md:py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-medium mb-6 flex items-center gap-2">
            <Heart size={18} className="text-primary" />
            Bài viết mới nhất
          </h2>

          <div className="space-y-6">
            {featuredReviews.map((post) => (
              <article
                key={post.id}
                className="group bg-card rounded-2xl border border-border/70 overflow-hidden hover:shadow-md transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-1/3 aspect-video sm:aspect-auto overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2.5 py-0.5 bg-primary/10 text-primary rounded-full">
                          {post.tag}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="font-medium group-hover:text-primary transition-colors mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                      <Link
                        to={`/blog`}
                        className="text-sm text-primary flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Đọc tiếp <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              Xem tất cả bài viết <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* My Current Routine */}
      <section className="py-8 md:py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-medium mb-6 flex items-center gap-2">
            <Star size={18} className="text-primary" />
            Routine hiện tại của mình
          </h2>

          <div className="bg-card rounded-2xl border border-border/70 p-5 md:p-6">
            <p className="text-sm text-muted-foreground mb-5">
              Đây là bộ routine mình đang dùng hằng ngày, tổng chi phí khoảng ~700k cho cả 4 bước. 
              Ai cũng mua được, không cần đắn đo nhiều! 😄
            </p>

            <div className="space-y-4">
              {[
                { step: 1, name: 'Sữa rửa mặt', product: 'Cetaphil Gentle Cleanser', price: '~150k', note: 'Dùng được 3-4 tháng' },
                { step: 2, name: 'Toner', product: 'Klairs Supple Preparation Toner', price: '~200k', note: 'Cấp ẩm cực tốt' },
                { step: 3, name: 'Serum', product: 'Cosrx Snail Mucin 96', price: '~250k', note: 'Da mình mịn hẳn' },
                { step: 4, name: 'Chống nắng', product: 'Biore UV Aqua Rich', price: '~180k', note: 'Nhẹ, không nhờn' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3">
                  <span className="w-7 h-7 bg-primary/15 text-primary rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">{item.name}</span>
                      <span className="text-sm font-medium text-primary">{item.price}</span>
                    </div>
                    <p className="text-sm font-medium">{item.product}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 italic">"{item.note}"</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-border/50 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Tổng chi phí ước tính</p>
                <p className="text-lg font-medium text-primary">~780k / bộ</p>
              </div>
              <p className="text-xs text-muted-foreground text-right max-w-[160px]">
                Dùng được khoảng 2-3 tháng tùy sản phẩm
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Note / CTA */}
      <section className="py-8 md:py-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-secondary/40 rounded-2xl p-5 md:p-6 text-center">
            <p className="text-sm text-muted-foreground leading-relaxed">
              💡 <strong>Mẹo:</strong> Bấm nút <span className="text-primary font-medium">"Tìm routine cho bạn"</span> ở 
              góc phải màn hình để mình gợi ý routine phù hợp với loại da và ngân sách của bạn nha! 
              Chỉ cần trả lời 3 câu hỏi nhanh thôi.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
