import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import HeroSection from './components/HeroSection';
import { PortfolioSection } from './components/portfolio/PortfolioSection';
import { SchedulingSection } from './components/scheduling/SchedulingSection';
import { ContactSection } from './components/contact/ContactSection';
import Footer from './components/Footer';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'scheduling', label: 'Book' },
  { id: 'contact', label: 'Contact' },
];

const businessHours = [
  { day: 'Monday', open: '10:00 AM', close: '6:00 PM' },
  { day: 'Tuesday', open: '10:00 AM', close: '6:00 PM' },
  { day: 'Wednesday', open: '10:00 AM', close: '6:00 PM' },
  { day: 'Thursday', open: '10:00 AM', close: '8:00 PM' },
  { day: 'Friday', open: '10:00 AM', close: '8:00 PM' },
  { day: 'Saturday', open: '11:00 AM', close: '5:00 PM' },
  { day: 'Sunday', open: 'Closed', close: 'Closed' },
];

const footerProps = {
  studioAddress: 'Darkline Arts Tattoo, Upland, CA 91786',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26431.39!2d-117.65!3d34.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c335c33a214c4d%3A0x3e9e2a3e5e7c3a0!2sUpland%2C+CA!5e0!3m2!1sen!2sus!4v1',
  socialLinks: [
    {
      platform: 'Ivonne - @vonntattoos',
      url: 'https://instagram.com/vonntattoos',
      icon: 'instagram',
    },
    {
      platform: 'Rob - @rawb_tattoos',
      url: 'https://instagram.com/rawb_tattoos',
      icon: 'instagram',
    },
  ],
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = sections.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-primary-bg text-gray-100 font-body overflow-x-hidden">
      <Navbar sections={sections} activeSection={activeSection} />
      <HeroSection
        studioName="Darkline Arts Tattoo"
        location="Upland, CA"
        businessHours={businessHours}
      />
      <PortfolioSection />
      <SchedulingSection />
      <ContactSection />
      <Footer
        studioAddress={footerProps.studioAddress}
        mapEmbedUrl={footerProps.mapEmbedUrl}
        socialLinks={footerProps.socialLinks}
      />
    </div>
  );
}

export default App;
