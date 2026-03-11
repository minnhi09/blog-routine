import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function About() {
  return (
    <div className="min-h-screen py-10 md:py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758270705555-015de348a48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFzaWFuJTIwd29tYW4lMjBzZWxmaWUlMjBjYXN1YWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzI4ODQzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Linh"
            className="w-24 h-24 rounded-full object-cover border-3 border-primary/30 mb-4"
          />
          <h1 className="text-2xl md:text-3xl font-medium">
            Về mình — Linh 🌿
          </h1>
          <p className="text-muted-foreground mt-1">Sinh viên • Skincare enthusiast • Budget queen</p>
        </div>

        {/* Story */}
        <div className="space-y-6">
          <div className="bg-card rounded-2xl p-5 md:p-6 border border-border/70">
            <h2 className="font-medium mb-3 text-lg">Chào mọi người! 👋</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                Mình là Linh, sinh viên năm 3 ngành Truyền thông ở Sài Gòn. Blog này bắt đầu từ 
                hồi mình... <em>phá nát da mặt</em> vì nghe theo quảng cáo mua skincare lung tung 😅
              </p>
              <p>
                Hồi năm nhất, mình bị mụn khá nặng nhưng lại không có tiền đi spa hay mua sản phẩm đắt tiền. 
                Mình bắt đầu tự research, đọc thành phần, xem review trên YouTube, và thử nghiệm trên chính da mình. 
                Sau gần 2 năm, mình đã tìm được những sản phẩm "chân ái" mà giá cả phải chăng.
              </p>
              <p>
                Blog này là nơi mình ghi lại những trải nghiệm thật, review thật, để các bạn sinh viên 
                không phải "đốt tiền" như mình ngày xưa. Tất cả sản phẩm mình review đều đã dùng ít nhất 1 tháng, 
                không có bài PR trá hình đâu nhé!
              </p>
            </div>
          </div>

          {/* My Skin Profile */}
          <div className="bg-card rounded-2xl p-5 md:p-6 border border-border/70">
            <h2 className="font-medium mb-3 text-lg">Thông tin da của mình 🧬</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Loại da', value: 'Hỗn hợp thiên dầu' },
                { label: 'Vùng T', value: 'Dầu nhiều' },
                { label: 'Vấn đề chính', value: 'Mụn ẩn, lỗ chân lông to' },
                { label: 'Da nhạy cảm', value: 'Hơi nhạy cảm' },
                { label: 'Tone da', value: 'Trung bình' },
                { label: 'Ngân sách', value: '~200k/sản phẩm' },
              ].map((item, i) => (
                <div key={i} className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why this blog */}
          <div className="bg-card rounded-2xl p-5 md:p-6 border border-border/70">
            <h2 className="font-medium mb-3 text-lg">Tại sao mình làm blog này? 💭</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">1. Review thật:</strong> Mình chỉ review sản phẩm đã dùng thực tế, 
                không nhận PR trá hình. Nếu có nhận sản phẩm miễn phí, mình sẽ ghi rõ.
              </p>
              <p>
                <strong className="text-foreground">2. Phù hợp sinh viên:</strong> Tất cả sản phẩm mình recommend 
                đều dưới 300k, vì mình hiểu cảm giác muốn chăm da nhưng ví mỏng.
              </p>
              <p>
                <strong className="text-foreground">3. Tool tìm routine:</strong> Mình tạo cái tool nhỏ để giúp các bạn 
                tìm routine phù hợp nhanh hơn, khỏi phải tìm kiếm mệt mỏi.
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-secondary/30 rounded-2xl p-5 border border-secondary/50">
            <h2 className="font-medium mb-2 text-sm">📌 Lưu ý nhỏ</h2>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              <li>• Một số link mua hàng là affiliate link — mình nhận hoa hồng nhỏ nếu bạn mua, nhưng giá không đổi.</li>
              <li>• Mỗi người một loại da, kết quả có thể khác nhau. Nên patch test trước khi dùng sản phẩm mới.</li>
              <li>• Blog chỉ mang tính tham khảo, không thay thế tư vấn từ bác sĩ da liễu nhé!</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground">
              Muốn hỏi mình về skincare? DM mình qua{' '}
              <a href="#" className="text-primary hover:underline">Instagram @linh.skincare</a>{' '}
              hoặc email{' '}
              <a href="#" className="text-primary hover:underline">linh.skincare@gmail.com</a> nha! 💌
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
