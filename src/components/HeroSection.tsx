import type { HeroSectionProps } from '../types';

function HeroSection({ studioName, location, businessHours }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-secondary-bg overflow-hidden"
    >
      {/* Decorative tattoo-related background pattern */}
      <div
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 50%, rgba(220, 20, 60, 0.1) 0%, transparent 50%),
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cpath d='M200 50 C250 100 300 150 280 200 C260 250 220 280 200 350 C180 280 140 250 120 200 C100 150 150 100 200 50Z' fill='none' stroke='%23D4AF37' stroke-width='1' opacity='0.4'/%3E%3Ccircle cx='200' cy='200' r='80' fill='none' stroke='%23D4AF37' stroke-width='0.5' opacity='0.3'/%3E%3Ccircle cx='200' cy='200' r='120' fill='none' stroke='%23D4AF37' stroke-width='0.5' opacity='0.2'/%3E%3Cpath d='M150 100 Q200 150 250 100' fill='none' stroke='%23DC143C' stroke-width='0.8' opacity='0.3'/%3E%3Cpath d='M150 300 Q200 250 250 300' fill='none' stroke='%23DC143C' stroke-width='0.8' opacity='0.3'/%3E%3C/svg%3E")
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minWidth: '50vw',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 tracking-tight">
          {studioName}
        </h1>

        <p className="text-xl text-gray-300 mb-8">{location}</p>

        {/* Business Hours */}
        <div className="mt-8">
          <h2 className="text-lg font-display font-semibold text-gold mb-4">
            Business Hours
          </h2>
          <ul className="space-y-1 text-gray-300 text-base">
            {businessHours.map((hours) => (
              <li key={hours.day} className="flex justify-center gap-4">
                <span className="w-28 text-right font-medium text-gray-100">
                  {hours.day}
                </span>
                <span className="w-36 text-left">
                  {hours.open} &ndash; {hours.close}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
