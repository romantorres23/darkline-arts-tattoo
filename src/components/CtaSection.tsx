export function CtaSection() {
  return (
    <section className="relative bg-secondary-bg overflow-hidden py-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Script text */}
        <div>
          <p className="font-script italic text-gold text-4xl md:text-5xl lg:text-6xl leading-tight">
            Your idea.<br />
            Our ink.<br />
            Something real.
          </p>
        </div>

        {/* Right: CTA content */}
        <div>
          <h2 className="text-white font-display text-2xl md:text-3xl uppercase tracking-wider mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-8 max-w-md">
            Book an appointment and let's create something you'll be proud to wear forever.
          </p>
          <a
            href="#booking"
            className="inline-flex items-center gap-4 px-8 py-4 bg-gold text-primary-bg uppercase text-sm tracking-widest-xl font-semibold hover:bg-gold-light transition-all duration-300 group"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Appointment
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;
