export default function HeroSection() {
  return (
    <section className="py-8 md:py-12 bg-gradient-to-b from-accent/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Pizza Hero */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 lg:col-span-2">
            <img
              src="/assets/generated/pizza-hero.dim_800x600.png"
              alt="Delicious Pizza at Chaat Di Hatti Kurukshetra"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-2xl md:text-3xl font-bold">Fresh Pizzas</h3>
            </div>
          </div>

          {/* Golgappe Hero */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/assets/generated/golgappe-hero.dim_800x600.png"
              alt="Authentic Golgappe (Pani Puri) in Kurukshetra"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-2xl md:text-3xl font-bold">Golgappe</h3>
            </div>
          </div>

          {/* Aloo Tikki */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/assets/generated/aloo-tikki.dim_600x450.png"
              alt="Crispy Aloo Tikki Chaat"
              className="w-full h-56 md:h-64 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-xl md:text-2xl font-bold">Aloo Tikki</h3>
            </div>
          </div>

          {/* Papdi Chaat */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/assets/generated/papdi-chaat.dim_600x450.png"
              alt="Tangy Papdi Chaat"
              className="w-full h-56 md:h-64 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-xl md:text-2xl font-bold">Papdi Chaat</h3>
            </div>
          </div>

          {/* Dahi Puri */}
          <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <img
              src="/assets/generated/dahi-puri.dim_600x450.png"
              alt="Refreshing Dahi Puri"
              className="w-full h-56 md:h-64 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white text-xl md:text-2xl font-bold">Dahi Puri</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
