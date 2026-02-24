import { Star, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const handleGoogleReviews = () => {
    window.open('https://g.page/r/YOUR_GOOGLE_PLACE_ID/review', '_blank', 'noopener,noreferrer');
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/chaatdihattikurukshetra/', '_blank', 'noopener,noreferrer');
  };

  const handleFacebook = () => {
    window.open('https://www.facebook.com/chaatdihattikurukshetra/', '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-primary tracking-tight">
              Chaat Di Hatti Kurukshetra
            </h1>
            <p className="text-base md:text-xl text-muted-foreground mt-2 font-medium">
              Best Chaat, Pizza & Street Food in Kurukshetra
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 w-full max-w-3xl">
            <Button
              onClick={handleGoogleReviews}
              size="lg"
              className="flex-1 min-w-[140px] h-12 md:h-14 text-base md:text-lg font-bold shadow-lg hover:shadow-xl transition-all"
            >
              <Star className="mr-2 h-5 w-5" />
              Google Reviews
            </Button>
            <Button
              onClick={handleInstagram}
              size="lg"
              variant="secondary"
              className="flex-1 min-w-[140px] h-12 md:h-14 text-base md:text-lg font-bold shadow-lg hover:shadow-xl transition-all"
            >
              <Instagram className="mr-2 h-5 w-5" />
              Instagram
            </Button>
            <Button
              onClick={handleFacebook}
              size="lg"
              variant="secondary"
              className="flex-1 min-w-[140px] h-12 md:h-14 text-base md:text-lg font-bold shadow-lg hover:shadow-xl transition-all"
            >
              <Facebook className="mr-2 h-5 w-5" />
              Facebook Page
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
