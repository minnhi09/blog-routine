import { useState } from 'react';
import { Sparkles, X, ChevronRight, ChevronLeft, ExternalLink, RotateCcw } from 'lucide-react';

interface Product {
  name: string;
  price: string;
  description: string;
  shopeeLink: string;
}

interface RoutineResult {
  skinTypeLabel: string;
  budgetLabel: string;
  steps: { step: string; product: Product }[];
}

const skinTypeOptions = [
  { label: '🧴 Da dầu', value: 'oily' },
  { label: '🌵 Da khô', value: 'dry' },
  { label: '🔀 Da hỗn hợp', value: 'combination' },
  { label: '🔴 Da mụn', value: 'acne' },
  { label: '🌸 Da nhạy cảm', value: 'sensitive' },
];

const budgetOptions = [
  { label: '💰 Dưới 100k/sp', value: 'under100k' },
  { label: '💵 Dưới 200k/sp', value: 'under200k' },
  { label: '💳 Dưới 300k/sp', value: 'under300k' },
];

const concernOptions = [
  { label: '😤 Mụn', value: 'acne' },
  { label: '✨ Kiểm soát dầu', value: 'oilControl' },
  { label: '💧 Dưỡng ẩm', value: 'hydration' },
  { label: '🌟 Làm sáng da', value: 'brightening' },
];

function getRoutine(answers: { skinType: string; budget: string; concern: string }): RoutineResult {
  const skinLabels: Record<string, string> = {
    oily: 'Da dầu', dry: 'Da khô', combination: 'Da hỗn hợp', acne: 'Da mụn', sensitive: 'Da nhạy cảm',
  };
  const budgetLabels: Record<string, string> = {
    under100k: 'Dưới 100k', under200k: 'Dưới 200k', under300k: 'Dưới 300k',
  };

  return {
    skinTypeLabel: skinLabels[answers.skinType] || '',
    budgetLabel: budgetLabels[answers.budget] || '',
    steps: [
      {
        step: 'Sữa rửa mặt',
        product: {
          name: answers.skinType === 'oily' || answers.skinType === 'acne'
            ? 'CeraVe Foaming Facial Cleanser'
            : 'Cetaphil Gentle Skin Cleanser',
          price: answers.skinType === 'oily' ? '~180k' : '~150k',
          description: answers.skinType === 'oily'
            ? 'Tạo bọt nhẹ, kiểm soát dầu tốt'
            : 'Dịu nhẹ, không gây khô da',
          shopeeLink: 'https://shopee.vn',
        },
      },
      {
        step: 'Toner',
        product: {
          name: answers.concern === 'oilControl'
            ? 'Some By Mi AHA-BHA-PHA Toner'
            : 'Klairs Supple Preparation Toner',
          price: '~200k',
          description: answers.concern === 'oilControl'
            ? 'Giúp kiểm soát dầu và thu nhỏ lỗ chân lông'
            : 'Cấp ẩm, làm dịu da',
          shopeeLink: 'https://shopee.vn',
        },
      },
      {
        step: 'Serum',
        product: {
          name: answers.concern === 'brightening'
            ? 'Melano CC Vitamin C Essence'
            : answers.concern === 'acne'
            ? 'Some By Mi Snail Truecica Serum'
            : 'Cosrx Snail Mucin 96 Essence',
          price: answers.concern === 'brightening' ? '~200k' : '~250k',
          description: answers.concern === 'brightening'
            ? 'Làm sáng da, mờ thâm nám'
            : answers.concern === 'acne'
            ? 'Phục hồi da, giảm mụn'
            : 'Dưỡng ẩm sâu, phục hồi da',
          shopeeLink: 'https://shopee.vn',
        },
      },
      {
        step: 'Kem chống nắng',
        product: {
          name: answers.skinType === 'oily'
            ? 'Biore UV Aqua Rich Watery Essence'
            : 'Anessa Perfect UV Sunscreen Mild Milk',
          price: '~180k',
          description: answers.skinType === 'oily'
            ? 'Kết cấu nhẹ, không nhờn, thấm nhanh'
            : 'Dịu nhẹ, phù hợp da nhạy cảm',
          shopeeLink: 'https://shopee.vn',
        },
      },
    ],
  };
}

export function SkinQuizWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0); // 0=skin, 1=budget, 2=concern, 3=result
  const [answers, setAnswers] = useState({ skinType: '', budget: '', concern: '' });
  const [result, setResult] = useState<RoutineResult | null>(null);

  const handleSelect = (field: string, value: string) => {
    const newAnswers = { ...answers, [field]: value };
    setAnswers(newAnswers);

    // Auto advance after selection
    setTimeout(() => {
      if (field === 'skinType') setStep(1);
      else if (field === 'budget') setStep(2);
      else if (field === 'concern') {
        setResult(getRoutine(newAnswers));
        setStep(3);
      }
    }, 300);
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({ skinType: '', budget: '', concern: '' });
    setResult(null);
  };

  const progressPercent = step >= 3 ? 100 : (step / 3) * 100;

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 hover:scale-105"
        >
          <Sparkles size={20} />
          <span className="hidden sm:inline">Tìm routine cho bạn</span>
          <span className="sm:hidden">Routine</span>
        </button>
      )}

      {/* Widget Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[340px] max-h-[520px] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-primary/10 px-4 py-3 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-primary" />
              <span className="text-sm font-medium">Tìm routine phù hợp</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-muted rounded-full transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Progress */}
          <div className="px-4 pt-3">
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {step < 3 ? `Bước ${step + 1}/3` : 'Hoàn thành!'}
            </p>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-4 py-3">
            {step === 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium mb-3">Loại da của bạn?</p>
                {skinTypeOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelect('skinType', opt.value)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm border transition-all ${
                      answers.skinType === opt.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-2">
                <p className="text-sm font-medium mb-3">Ngân sách mỗi sản phẩm?</p>
                {budgetOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelect('budget', opt.value)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm border transition-all ${
                      answers.budget === opt.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <p className="text-sm font-medium mb-3">Vấn đề da chính?</p>
                {concernOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelect('concern', opt.value)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm border transition-all ${
                      answers.concern === opt.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50 hover:bg-muted/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && result && (
              <div className="space-y-3">
                <div className="bg-primary/5 rounded-xl p-3">
                  <p className="text-xs text-muted-foreground">
                    Routine cho <span className="font-medium text-foreground">{result.skinTypeLabel}</span> • {result.budgetLabel}
                  </p>
                </div>
                {result.steps.map((s, i) => (
                  <div key={i} className="border border-border rounded-xl p-3 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs font-medium">
                        {i + 1}
                      </span>
                      <span className="text-xs text-muted-foreground">{s.step}</span>
                    </div>
                    <p className="text-sm font-medium">{s.product.name}</p>
                    <p className="text-xs text-muted-foreground">{s.product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">{s.product.price}</span>
                      <a
                        href={s.product.shopeeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary flex items-center gap-1 hover:underline"
                      >
                        Mua ngay <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-border flex items-center justify-between">
            {step > 0 && step < 3 && (
              <button
                onClick={() => setStep(step - 1)}
                className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors"
              >
                <ChevronLeft size={14} /> Quay lại
              </button>
            )}
            {step === 3 && (
              <button
                onClick={handleReset}
                className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground transition-colors"
              >
                <RotateCcw size={14} /> Làm lại
              </button>
            )}
            <span className="text-[10px] text-muted-foreground ml-auto">by Linh 🌿</span>
          </div>
        </div>
      )}
    </>
  );
}
