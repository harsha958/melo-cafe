import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Menu } from '@/components/menu';
import { Features } from '@/components/features';
import { About } from '@/components/about';
import { Reviews } from '@/components/reviews';
import { Gallery } from '@/components/gallery';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <Menu />
      <Features />
      <About />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
