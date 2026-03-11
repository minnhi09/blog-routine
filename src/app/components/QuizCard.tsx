interface QuizOption {
  label: string;
  value: string;
}

interface QuizCardProps {
  question: string;
  options: QuizOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}

export function QuizCard({ question, options, selectedValue, onSelect }: QuizCardProps) {
  return (
    <div className="bg-card rounded-2xl shadow-lg p-6 md:p-8 space-y-6 border border-border">
      <h2 className="text-xl md:text-2xl font-semibold text-card-foreground">{question}</h2>
      <div className="space-y-3">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`w-full p-4 rounded-xl border-2 transition-all duration-200 text-left ${
              selectedValue === option.value
                ? 'border-primary bg-primary/10 shadow-md'
                : 'border-border hover:border-primary/50 hover:bg-muted/50'
            }`}
          >
            <span className="font-medium">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
