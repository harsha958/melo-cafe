import Image from 'next/image';

const menuItems = [
  {
    id: 1,
    name: 'Espresso',
    description: 'Rich, concentrated shot of pure coffee perfection',
    price: '$2.50',
    image: '/espresso.jpg',
  },
  {
    id: 2,
    name: 'Cappuccino',
    description: 'Smooth espresso with velvety steamed milk and foam',
    price: '$4.00',
    image: '/cappuccino.jpg',
  },
  {
    id: 3,
    name: 'Cold Brew',
    description: 'Refreshing cold-steeped coffee served over ice',
    price: '$4.50',
    image: '/cold-brew.jpg',
  },
  {
    id: 4,
    name: 'Croissant',
    description: 'Buttery, flaky pastry baked fresh daily',
    price: '$3.50',
    image: '/croissant.jpg',
  },
  {
    id: 5,
    name: 'Sandwich',
    description: 'Gourmet sandwich with fresh ingredients and quality bread',
    price: '$7.50',
    image: '/sandwich.jpg',
  },
  {
    id: 6,
    name: 'Dessert',
    description: 'Indulgent sweet treat to complement your coffee',
    price: '$5.00',
    image: '/dessert.jpg',
  },
];

export function Menu() {
  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Featured Menu
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Carefully selected items crafted with love and the finest ingredients
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="fade-in-up hover-scale bg-white rounded-lg overflow-hidden border border-border shadow-sm"
            >
              {/* Image */}
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  quality={85}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                  <span className="text-lg font-semibold text-primary whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-foreground/60">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
