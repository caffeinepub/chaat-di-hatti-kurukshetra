export default function MenuHighlights() {
  const menuItems = [
    {
      name: 'Chaat Platter',
      image: '/assets/generated/chaat-platter.dim_800x600.png',
      description: 'Assorted chaat items perfect for sharing',
    },
    {
      name: 'Crispy Samosas',
      image: '/assets/generated/samosa-menu.dim_400x300.png',
      description: 'Golden fried samosas with tangy chutney',
    },
    {
      name: 'Pakora Platter',
      image: '/assets/generated/pakora-menu.dim_400x300.png',
      description: 'Crispy vegetable pakoras with green chutney',
    },
    {
      name: 'Pav Bhaji',
      image: '/assets/generated/pav-bhaji-menu.dim_400x300.png',
      description: 'Spicy vegetable curry with buttered pav',
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4">
            Menu Highlights
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our signature street food dishes and pizza cafe specialties in Kurukshetra
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-border"
            >
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
