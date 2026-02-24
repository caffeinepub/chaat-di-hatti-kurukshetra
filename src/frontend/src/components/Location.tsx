import { MapPin } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">
            Visit Us
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground flex items-center justify-center gap-2">
            <MapPin className="h-6 w-6" />
            Chaat Di Hatti Kurukshetra
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110535.52345678901!2d76.8!3d29.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDU4JzEyLjAiTiA3NsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chaat Di Hatti Kurukshetra Location"
            />
          </div>
          <p className="text-center text-muted-foreground mt-6 text-sm md:text-base">
            Note: Please update the Google Maps embed URL with your actual location coordinates
          </p>
        </div>
      </div>
    </section>
  );
}
