import { ArrowRight, Clock, Search } from 'lucide-react';
import { useState } from 'react';

export function Blog() {
  const [activeTag, setActiveTag] = useState('Tất cả');

  const blogPosts = [
    {
      id: 1,
      title: 'Review Cetaphil Gentle Cleanser — sữa rửa mặt "quốc dân" có thật sự tốt?',
      excerpt: 'Mình đã dùng em này suốt 6 tháng qua. Kết luận: đáng tiền, nhưng không phải ai cũng hợp...',
      image: 'https://images.unsplash.com/photo-1677725283538-3059b797136e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbnNlciUyMGJvdHRsZSUyMG1pbmltYWx8ZW58MXx8fHwxNzcyODgzNjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '5 tháng 3, 2026',
      readTime: '5 phút',
      tag: 'Review',
      rating: 4.5,
    },
    {
      id: 2,
      title: 'Routine 4 bước cho sinh viên — dưới 500k cả bộ luôn!',
      excerpt: 'Chia sẻ bộ routine mình đang dùng hằng ngày, cực kỳ tiết kiệm mà da vẫn ổn.',
      image: 'https://images.unsplash.com/photo-1601408993947-6ef9e7a1ed97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGZsYXRsYXklMjBhZXN0aGV0aWMlMjBwYXN0ZWx8ZW58MXx8fHwxNzcyODg0MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      date: '3 tháng 3, 2026',
      readTime: '8 phút',
      tag: 'Hướng dẫn',
    },
    {
      id: 3,
      title: 'So sánh 3 toner dưới 200k — em nào đáng mua nhất?',
      excerpt: 'Test thực tế Klairs, Some By Mi, và Benton. Kết quả bất ngờ luôn các bạn ơi!',
      image: 'https://images.unsplash.com/photo-1772023042063-ef4ae9bc6d39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b25lciUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc3Mjg4MzY4MHww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '1 tháng 3, 2026',
      readTime: '6 phút',
      tag: 'So sánh',
    },
    {
      id: 4,
      title: 'Top kem chống nắng dưới 200k — mình đã thử hết rồi!',
      excerpt: 'Là sinh viên thì mình hiểu cái cảm giác muốn bảo vệ da nhưng ví mỏng. Đây là danh sách mình tin dùng.',
      image: 'https://images.unsplash.com/photo-1681916815996-9fdc49fe489a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zY3JlZW4lMjB0dWJlJTIwYm90dGxlfGVufDF8fHx8MTc3Mjg4MzY4MXww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '28 tháng 2, 2026',
      readTime: '7 phút',
      tag: 'Review',
      rating: 5,
    },
    {
      id: 5,
      title: 'Mình đã trị mụn thành công với ngân sách sinh viên',
      excerpt: 'Chia sẻ hành trình 3 tháng trị mụn của mình. Không cần đến spa, không cần sản phẩm đắt tiền.',
      image: 'https://images.unsplash.com/photo-1609357912334-e96886c0212b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmUlMjBuYXR1cmFsJTIwYmVhdXR5fGVufDF8fHx8MTc3Mjg4MzY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '25 tháng 2, 2026',
      readTime: '10 phút',
      tag: 'Chia sẻ',
    },
    {
      id: 6,
      title: 'Kem dưỡng ẩm cho da khô — 3 lựa chọn giá sinh viên',
      excerpt: 'Da khô mùa đông khổ lắm, nhưng 3 em kem dưỡng này đã cứu mình.',
      image: 'https://images.unsplash.com/photo-1763503836825-97f5450d155a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2lzdHVyaXplciUyMGNyZWFtJTIwamFyfGVufDF8fHx8MTc3Mjg4MTUwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      date: '22 tháng 2, 2026',
      readTime: '5 phút',
      tag: 'Review',
      rating: 4,
    },
  ];

  const tags = ['Tất cả', 'Review', 'Hướng dẫn', 'So sánh', 'Chia sẻ'];

  const filtered = activeTag === 'Tất cả'
    ? blogPosts
    : blogPosts.filter(p => p.tag === activeTag);

  const renderStars = (rating: number) => {
    return (
      <span className="text-xs">
        {'★'.repeat(Math.floor(rating))}
        {rating % 1 !== 0 && '½'}
        {'☆'.repeat(5 - Math.ceil(rating))}
      </span>
    );
  };

  return (
    <div className="min-h-screen py-10 md:py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-medium mb-2">
            Review & Chia sẻ 📝
          </h1>
          <p className="text-muted-foreground">
            Tất cả review đều là trải nghiệm thực tế của mình, không có bài PR nha!
          </p>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                activeTag === tag
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-5">
          {filtered.map((post) => (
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
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs px-2.5 py-0.5 bg-primary/10 text-primary rounded-full">
                        {post.tag}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={12} /> {post.readTime}
                      </span>
                      {post.rating && (
                        <span className="text-yellow-500">{renderStars(post.rating)}</span>
                      )}
                    </div>
                    <h2 className="font-medium group-hover:text-primary transition-colors mb-2 line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <span className="text-sm text-primary flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                      Đọc tiếp <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Search size={32} className="mx-auto mb-3 opacity-50" />
            <p>Chưa có bài viết nào trong mục này</p>
          </div>
        )}
      </div>
    </div>
  );
}
