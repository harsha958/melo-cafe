import { Coffee, Home, Clock, Users, Star, MessageCircle } from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Coffee,
    title: 'Fresh Ingredients',
    description: 'Premium quality coffee beans roasted weekly',
  },
  {
    id: 2,
    icon: Home,
    title: 'Cozy Ambience',
    description: 'Warm, inviting spaces designed for relaxation',
  },
  {
    id: 3,
    icon: Clock,
    title: 'Fast Takeaway',
    description: 'Quick service without compromising quality',
  },
  {
    id: 4,
    icon: Users,
    title: 'Friendly Staff',
    description: 'Our team is dedicated to excellent service',
  },
  {
    id: 5,
    icon: Star,
    title: 'Great Reviews',
    description: 'Trusted and loved by our community',
  },
  {
    id: 6,
    icon: MessageCircle,
    title: 'Easy Ordering',
    description: 'Order directly on WhatsApp for convenience',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Why Customers Love Us
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Discover what makes Melo Cafe special
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="fade-in-up hover-scale p-8 bg-background rounded-lg border border-border shadow-sm"
              >
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-foreground/60">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
