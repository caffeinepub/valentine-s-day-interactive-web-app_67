import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-6 text-center text-sm text-muted-foreground">
      <p className="flex items-center justify-center gap-2 flex-wrap">
        <span>© 2025. Built with</span>
        <Heart className="w-4 h-4 text-pink-500 dark:text-pink-400 fill-current inline-block animate-pulse-heart" />
        <span>using</span>
        <a
          href="https://caffeine.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 font-medium underline underline-offset-2 transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
