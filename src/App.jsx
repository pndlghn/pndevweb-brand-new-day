import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import TestimonialOne from './sections/TestimonialOne';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import Services from './sections/Service';
import Pricing from './sections/Pricing';
import FAQ from './sections/Faq';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <TestimonialOne />
        <Portfolio />
        <Process />
        <Services />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}