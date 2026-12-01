import { useState, useEffect } from 'react';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'info', label: 'Info' },
  { id: 'booking', label: 'Booking' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black lg:bg-primary-bg/95 lg:backdrop-blur-sm' : 'bg-black lg:bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center"
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/darkline_logo.png`}
            alt="Darkline Arts Tattoo"
            className="h-12"
          />
        </a>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="text-white text-sm font-medium uppercase tracking-wider hover:text-gold transition-colors duration-200"
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: CTA + hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#booking"
            className="hidden md:inline-flex items-center px-6 py-2.5 border border-gold text-gold text-sm font-medium uppercase tracking-wider hover:bg-gold hover:text-primary-bg transition-all duration-200"
            onClick={(e) => handleLinkClick(e, 'booking')}
          >
            Book Appointment
          </a>

          {/* Hamburger */}
          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-transform duration-300 ${
                isMenuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-opacity duration-200 ${
                isMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[2px] w-6 bg-white rounded transition-transform duration-300 ${
                isMenuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </nav>

      {/* Mobile menu (outside <nav>: backdrop-filter on nav would trap this fixed element) */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-[72px] bg-primary-bg/98 backdrop-blur-md z-40 flex flex-col items-center justify-center transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="menu"
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.id} role="none">
              <a
                href={`#${link.id}`}
                role="menuitem"
                className="text-white text-2xl font-display uppercase tracking-wider hover:text-gold transition-colors"
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li role="none">
            <a
              href="#booking"
              role="menuitem"
              className="inline-flex items-center px-8 py-3 border border-gold text-gold text-lg font-medium uppercase tracking-wider hover:bg-gold hover:text-primary-bg transition-all duration-200 mt-4"
              onClick={(e) => handleLinkClick(e, 'booking')}
            >
              Book Appointment
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
