import { Utensils, Award, Heart } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
            About Chaat Di Hatti Kurukshetra
          </h2>
          <div className="prose prose-lg max-w-none text-foreground/90">
            <p className="text-lg md:text-xl leading-relaxed mb-6">
              Welcome to <strong>Chaat Di Hatti Kurukshetra</strong>, your ultimate destination for authentic Indian street food and delicious pizzas! Located in the heart of Kurukshetra, we bring you the vibrant flavors of India's beloved chaat culture combined with modern favorites.
            </p>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              Our specialty lies in serving the <strong>best Golgappe in Kurukshetra</strong>, crispy Aloo Tikki, tangy Papdi Chaat, and refreshing Dahi Puri. We also offer mouth-watering pizzas, samosas, pakoras, and Pav Bhaji that keep our customers coming back for more. Every dish is prepared fresh with authentic spices and ingredients, ensuring an unforgettable taste experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <Utensils className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Authentic Flavors</h3>
              <p className="text-muted-foreground">Traditional recipes passed down through generations</p>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality Ingredients</h3>
              <p className="text-muted-foreground">Fresh, premium ingredients in every dish</p>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Made with Love</h3>
              <p className="text-muted-foreground">Every plate served with care and passion</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
