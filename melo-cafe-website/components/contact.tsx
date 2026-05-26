import { MapPin, Clock, Mail, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Visit Us
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            We&apos;d love to see you at Melo Cafe
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Location</h3>
                <p className="text-foreground/60">
                  123 Coffee Street<br />
                  Downtown District<br />
                  Your City, ST 12345
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Hours</h3>
                <p className="text-foreground/60">
                  Monday - Sunday<br />
                  8:00 AM - 10:00 PM
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <a
                  href="mailto:hello@melocafe.com"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  hello@melocafe.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                <a
                  href="tel:+1234567890"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover-scale mt-4"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Right Column - Map */}
          <div className="relative h-96 rounded-lg overflow-hidden border border-border shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1506773206546!2d-74.00601502346941!3d40.71277097138248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMTIuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
