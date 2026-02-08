import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

interface ValentineQuestionProps {
  onYesClick: () => void;
}

export default function ValentineQuestion({ onYesClick }: ValentineQuestionProps) {
  const [refusalCount, setRefusalCount] = useState(0);
  const [yesButtonScale, setYesButtonScale] = useState(1);

  const refusalTexts = [
    'Think again 😏',
    'Are you sure? 🥺',
    'Pookie please 🥹',
    "Don't do this to me 😢",
    'I am gonna cry 😭',
    "You can't say no 💔"
  ];

  const handleNoClick = () => {
    if (refusalCount < refusalTexts.length) {
      setRefusalCount(refusalCount + 1);
      setYesButtonScale(yesButtonScale + 0.15);
    }
  };

  const isRefusalDisabled = refusalCount >= refusalTexts.length;

  return (
    <div className="relative w-full max-w-2xl mx-auto animate-fade-in">
      {/* Floating hearts decoration */}
      <div className="absolute -top-20 -left-10 text-pink-400 dark:text-pink-600 animate-float opacity-60">
        <Heart className="w-16 h-16 fill-current" />
      </div>
      <div className="absolute -top-16 -right-8 text-rose-400 dark:text-rose-600 animate-float opacity-60" style={{ animationDelay: '0.5s' }}>
        <Heart className="w-12 h-12 fill-current" />
      </div>
      <div className="absolute -bottom-12 left-1/4 text-red-400 dark:text-red-600 animate-float opacity-60" style={{ animationDelay: '1s' }}>
        <Heart className="w-10 h-10 fill-current" />
      </div>
      <div className="absolute top-1/2 -right-16 text-pink-300 dark:text-pink-700 animate-float opacity-60" style={{ animationDelay: '1.5s' }}>
        <Heart className="w-14 h-14 fill-current" />
      </div>
      <div className="absolute top-1/3 -left-12 text-rose-300 dark:text-rose-700 animate-float opacity-60" style={{ animationDelay: '2s' }}>
        <Heart className="w-8 h-8 fill-current" />
      </div>

      {/* Main card */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-pink-200 dark:border-pink-800">
        {/* Large heart icon */}
        <div className="flex justify-center mb-8">
          <Heart className="w-24 h-24 md:w-32 md:h-32 text-pink-500 dark:text-pink-400 fill-current animate-pulse-heart" />
        </div>

        {/* Question text */}
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-12 bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 dark:from-pink-400 dark:via-rose-400 dark:to-red-400 bg-clip-text text-transparent leading-tight">
          Will you be my Valentine?
        </h1>

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {/* Yes button - grows with each refusal */}
          <Button
            onClick={onYesClick}
            size="lg"
            style={{
              transform: `scale(${yesButtonScale})`,
              transition: 'transform 0.3s ease-out'
            }}
            className="text-xl px-12 py-6 h-auto bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-10"
          >
            Yes! 💕
          </Button>

          {/* No button - changes text on click, eventually disappears */}
          {!isRefusalDisabled && (
            <Button
              variant="destructive"
              size="lg"
              onClick={handleNoClick}
              className="text-xl px-12 py-6 h-auto font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {refusalCount === 0 ? 'No 😢' : refusalTexts[refusalCount - 1]}
            </Button>
          )}
        </div>

        {/* Hint text */}
        {refusalCount === 0 && (
          <p className="text-center mt-8 text-muted-foreground text-sm md:text-base italic">
            Choose wisely... 💖
          </p>
        )}
        {refusalCount > 0 && refusalCount < refusalTexts.length && (
          <p className="text-center mt-8 text-muted-foreground text-sm md:text-base italic animate-fade-in">
            The "Yes" button is getting bigger... 👀
          </p>
        )}
        {isRefusalDisabled && (
          <p className="text-center mt-8 text-pink-600 dark:text-pink-400 text-sm md:text-base italic font-semibold animate-fade-in">
            You know what to do now... 💕
          </p>
        )}
      </div>
    </div>
  );
}
