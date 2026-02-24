import { Phone, MessageCircle, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const phoneNumber = '+919876543210'; // Replace with actual phone number
  const whatsappNumber = '919876543210'; // Replace with actual WhatsApp number
  const mapsUrl = 'https://www.google.com/maps/dir/?api=1&destination=29.97,76.8'; // Replace with actual coordinates

  const handleCallNow = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi! I would like to know more about Chaat Di Hatti Kurukshetra.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleGetDirections = () => {
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-6">
            Get in Touch
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-12">
            Visit us today or reach out for any queries. We're here to serve you the best street food in Kurukshetra!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Button
              onClick={handleCallNow}
              size="lg"
              className="h-20 md:h-24 text-lg md:text-xl font-bold shadow-xl hover:shadow-2xl transition-all flex flex-col gap-2 py-6"
            >
              <Phone className="h-8 w-8" />
              <span>Call Now</span>
            </Button>

            <Button
              onClick={handleWhatsApp}
              size="lg"
              variant="secondary"
              className="h-20 md:h-24 text-lg md:text-xl font-bold shadow-xl hover:shadow-2xl transition-all flex flex-col gap-2 py-6"
            >
              <MessageCircle className="h-8 w-8" />
              <span>WhatsApp</span>
            </Button>

            <Button
              onClick={handleGetDirections}
              size="lg"
              variant="secondary"
              className="h-20 md:h-24 text-lg md:text-xl font-bold shadow-xl hover:shadow-2xl transition-all flex flex-col gap-2 py-6"
            >
              <Navigation className="h-8 w-8" />
              <span>Get Directions</span>
            </Button>
          </div>

          <div className="mt-12 p-6 bg-card rounded-xl shadow-lg border border-border">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Opening Hours</h3>
            <p className="text-muted-foreground text-lg">
              Monday - Sunday: 10:00 AM - 10:00 PM
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              (Please update with actual opening hours)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
