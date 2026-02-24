import { Star, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CustomerReviews() {
  const handleLeaveReview = () => {
    window.open('https://g.page/r/YOUR_GOOGLE_PLACE_ID/review', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-accent/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Star className="h-16 w-16 md:h-20 md:w-20 text-primary mx-auto mb-4 fill-primary" />
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">
              Love Our Food?
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Share your experience and help others discover the best chaat and street food in Kurukshetra!
            </p>
          </div>

          <Button
            onClick={handleLeaveReview}
            size="lg"
            className="h-16 md:h-20 px-8 md:px-12 text-xl md:text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all hover:scale-105"
          >
            <MessageSquare className="mr-3 h-7 w-7" />
            Leave a Review
          </Button>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic">"Best Golgappe in Kurukshetra! Authentic taste and great service."</p>
              <p className="text-sm text-muted-foreground mt-3 font-semibold">- Happy Customer</p>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic">"Amazing chaat and pizza! A must-visit place for street food lovers."</p>
              <p className="text-sm text-muted-foreground mt-3 font-semibold">- Food Enthusiast</p>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <div className="flex justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic">"Fresh ingredients, delicious flavors. Highly recommended!"</p>
              <p className="text-sm text-muted-foreground mt-3 font-semibold">- Local Foodie</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
