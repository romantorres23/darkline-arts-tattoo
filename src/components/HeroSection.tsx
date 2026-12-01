function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden flex flex-col lg:flex-row lg:items-center"
    >
      {/* === MOBILE LAYOUT === */}
      {/* Image at top on mobile */}
      <div className="relative w-full h-[50vh] lg:hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/outside.jpg`}
          alt="Darkline Arts tattoo studio"
          className="w-full h-full object-cover"
        />
        {/* Bottom fade to black */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" aria-hidden="true" />
      </div>

      {/* === DESKTOP LAYOUT === */}
      {/* Background image on right side (desktop only) */}
      <img
        src={`${import.meta.env.BASE_URL}images/outside.jpg`}
        alt="Darkline Arts tattoo studio"
        className="hidden lg:block absolute inset-y-0 right-0 w-[60%] h-full object-cover"
      />

      {/* Gradient overlay that fades the left edge of the image to black (desktop only) */}
      <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-black from-40% via-black/90 via-50% to-transparent z-[1]" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-32">
        <div className="max-w-2xl">
          {/* Main heading */}
          <h1 className="text-white leading-[0.85]">
            <span className="block font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl whitespace-nowrap tracking-[0.08em] scale-y-[1.3] origin-bottom">DARKLINE ARTS</span>
            <span className="block font-display-light font-normal text-2xl md:text-4xl lg:text-5xl tracking-[0.5em] text-gray-300 scale-x-[0.75] scale-y-[1.1] origin-left">
              TATTOO
            </span>
          </h1>

          {/* Gold divider */}
          <div className="w-16 h-[2px] bg-gold mt-6 mb-6" aria-hidden="true" />

          {/* Subtitle */}
          <p className="text-white/90 font-body text-sm uppercase tracking-widest-xl mb-1">
            Private Studio
          </p>
          <p className="text-white/90 font-body text-sm uppercase tracking-widest-xl mb-8">
            By Appointment Only
          </p>

          {/* Gold divider */}
          <div className="w-12 h-[1px] bg-gold mb-8" aria-hidden="true" />

          {/* Description */}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-md">
            Custom tattoos. Timeless art.<br />
            Made for you, by appointment only.
          </p>

          {/* CTA Button */}
          <a
            href="#booking"
            className="inline-flex items-center gap-4 px-8 py-4 border border-white/30 text-white uppercase text-sm tracking-widest-xl font-medium hover:border-gold hover:text-gold transition-all duration-300 group"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Your Appointment
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Vertical side text (desktop only) */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-10">
        <p className="text-white/60 text-xs uppercase tracking-widest-xl [writing-mode:vertical-rl] rotate-180">
          Art you wear. Forever.
        </p>
      </div>
    </section>
  );
}

export default HeroSection;
