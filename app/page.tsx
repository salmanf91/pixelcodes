import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Process from '@/components/Process/Process';
import Technologies from '@/components/Technologies/Technologies';
import Services from '@/components/Services/Services';
import Testimonials from '@/components/Testimonials/Testimonials';
import FAQ from '@/components/FAQ/FAQ';
import CTA from '@/components/CTA/CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Process />
      <Technologies />
      <Services />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}