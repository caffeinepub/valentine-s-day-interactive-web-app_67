import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ValentineSuccess() {
  const handleRestart = () => {
    window.location.reload();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto animate-fade-in">
      {/* Celebration hearts */}
      <div className="absolute -top-10 left-1/4 text-pink-400 animate-float opacity-80">
        <Heart className="w-12 h-12 fill-current" />
      </div>
      <div className="absolute -top-8 right-1/4 text-rose-400 animate-float opacity-80" style={{ animationDelay: '0.3s' }}>
        <Heart className="w-10 h-10 fill-current" />
      </div>
      <div className="absolute top-1/4 -left-8 text-red-400 animate-float opacity-80" style={{ animationDelay: '0.6s' }}>
        <Sparkles className="w-10 h-10 fill-current" />
      </div>
      <div className="absolute top-1/3 -right-8 text-pink-400 animate-float opacity-80" style={{ animationDelay: '0.9s' }}>
        <Sparkles className="w-10 h-10 fill-current" />
      </div>

      {/* Success card */}
      <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-pink-300 dark:border-pink-700">
        {/* Success message */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-600 via-rose-600 to-red-600 dark:from-pink-400 dark:via-rose-400 dark:to-red-400 bg-clip-text text-transparent">
            Yeaaaaaa love you cutie 💖
          </h2>
        </div>

        {/* Meme image */}
        <div className="mb-8 flex justify-center">
          <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-pink-200 dark:border-pink-800 max-w-md">
            <img
              src="/assets/generated/valentine-success-meme-love-you.dim_400x400.png"
              alt="Valentine's success celebration"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* Additional message */}
        <div className="text-center space-y-4">
          <div className="flex justify-center gap-2 text-pink-500 dark:text-pink-400">
            <Heart className="w-6 h-6 fill-current animate-pulse-heart" />
            <Heart className="w-6 h-6 fill-current animate-pulse-heart" style={{ animationDelay: '0.2s' }} />
            <Heart className="w-6 h-6 fill-current animate-pulse-heart" style={{ animationDelay: '0.4s' }} />
          </div>
          
          {/* Restart button */}
          <div className="pt-4">
            <Button
              onClick={handleRestart}
              variant="outline"
              className="text-base px-8 py-4 h-auto rounded-full border-2 border-pink-300 dark:border-pink-700 hover:bg-pink-50 dark:hover:bg-pink-950"
            >
              Ask Again 💕
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
