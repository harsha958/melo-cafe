import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Coffee Enthusiast',
    content: 'The best espresso in town. Simple, elegant, and absolutely delicious. Melo is my sanctuary.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James Martinez',
    role: 'Remote Worker',
    content: 'Perfect place to work. Great wifi, amazing coffee, and a peaceful atmosphere. Highly recommended!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Wilson',
    role: 'Regular Customer',
    content: 'The staff is incredibly friendly and the pastries are always fresh. Worth every visit!',
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Real stories from people who love Melo Cafe
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="fade-in-up hover-scale p-8 bg-background rounded-lg border border-border shadow-sm"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                    strokeWidth={0}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/70 mb-6 italic">&quot;{review.content}&quot;</p>

              {/* Author */}
              <div>
                <p className="font-semibold text-foreground">{review.name}</p>
                <p className="text-sm text-foreground/50">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
