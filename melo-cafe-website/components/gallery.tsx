import Image from 'next/image';

const galleryImages = [
  {
    id: 1,
    src: '/gallery-1.jpg',
    alt: 'Coffee latte art with pastry',
  },
  {
    id: 2,
    src: '/gallery-2.jpg',
    alt: 'Modern cafe interior',
  },
  {
    id: 3,
    src: '/gallery-3.jpg',
    alt: 'Barista preparing specialty coffee',
  },
];

export function Gallery() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Glimpses of the Melo experience
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="fade-in-up hover-scale relative h-64 rounded-lg overflow-hidden border border-border shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                quality={85}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
