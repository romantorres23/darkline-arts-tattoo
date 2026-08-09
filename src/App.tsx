import { Navbar } from './components/Navbar';
import HeroSection from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GalleryPreview } from './components/GalleryPreview';
import { PortfolioSection } from './components/portfolio/PortfolioSection';
import { FeaturesStrip } from './components/FeaturesStrip';
import { SchedulingSection } from './components/scheduling/SchedulingSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/contact/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary-bg text-gray-100 font-body overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <GalleryPreview />
      <PortfolioSection />
      <FeaturesStrip />
      <SchedulingSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;
