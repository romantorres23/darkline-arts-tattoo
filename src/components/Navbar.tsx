import { useState } from 'react';
import { NavbarProps } from '../types';

export function Navbar({ sections, activeSection }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-charcoal" role="navigation" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <a
          href="#hero"
          className="text-gold font-display font-bold text-xl"
          onClick={(e) => handleLinkClick(e, 'hero')}
        >
          Darkline Arts
        </a>

        {/* Desktop navigation */}
        <ul className="hidden md:flex gap-6">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`transition-colors hover:text-gold ${
                  activeSection === section.id ? 'text-gold' : 'text-gray-100'
                }`}
                onClick={(e) => handleLinkClick(e, section.id)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className="md:hidden flex items-center justify-center w-11 h-11 text-gray-100 hover:text-gold transition-colors"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile overlay menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 top-[60px] bg-secondary-bg z-40 flex flex-col items-center justify-center"
          role="menu"
        >
          <ul className="flex flex-col items-center gap-8">
            {sections.map((section) => (
              <li key={section.id} role="none">
                <a
                  href={`#${section.id}`}
                  role="menuitem"
                  className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-4 py-2 text-2xl font-display transition-colors hover:text-gold ${
                    activeSection === section.id ? 'text-gold' : 'text-gray-100'
                  }`}
                  onClick={(e) => handleLinkClick(e, section.id)}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
