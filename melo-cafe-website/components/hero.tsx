import Image from 'next/image';

export function Hero() {
  return (
    <section className="pt-20 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero-coffee.jpg"
          alt="Melo Cafe"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background/90" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 fade-in-up">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-4 tracking-tight text-balance">
          Melo <span className="text-primary">Cafe</span>
        </h1>
        <p className="text-lg sm:text-xl text-foreground/70 mb-2 max-w-2xl mx-auto text-balance">
          Fresh coffee. Calm spaces. Good moments.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover-scale"
          >
            View Menu
          </a>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-foreground text-foreground rounded-full font-medium hover-scale hover:bg-foreground/5"
          >
            Order on WhatsApp
          </a>
        </div>

        {/* Trust Text */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-foreground/60">
          <div className="flex items-center gap-2">
            <span className="text-primary text-lg">✓</span> Open daily
          </div>
          <div className="hidden sm:block w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-primary text-lg">✓</span> Fast pickup
          </div>
          <div className="hidden sm:block w-px h-4 bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-primary text-lg">✓</span> Freshly brewed
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-foreground/40"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
