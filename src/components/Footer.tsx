import { useState } from 'react';
import type { FooterProps } from '../types';

function Footer({ studioAddress, mapEmbedUrl, socialLinks }: FooterProps) {
  const [mapFailed, setMapFailed] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-secondary-bg border-t border-charcoal-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Google Maps Embed */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-display font-semibold text-gold mb-4">
              Find Us
            </h3>
            {mapFailed ? (
              <p className="text-gray-300">{studioAddress}</p>
            ) : (
              <iframe
                src={mapEmbedUrl}
                title="Darkline Arts Tattoo location on Google Maps"
                style={{ minWidth: '300px', minHeight: '200px' }}
                className="w-full h-64 rounded border border-charcoal-light"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onError={() => setMapFailed(true)}
              />
            )}
          </div>

          {/* Social Links */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-display font-semibold text-gold mb-4">
              Follow Us
            </h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-gold transition-colors"
                    aria-label={`Follow us on ${link.platform}`}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    <span>{link.platform}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-charcoal-light text-center">
          <p className="text-gray-400">
            &copy; {currentYear} Darkline Arts Tattoo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
