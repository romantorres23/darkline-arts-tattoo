export function AboutSection() {
  return (
    <section id="about" className="relative bg-primary-bg">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left: Studio images */}
        <div className="relative grid grid-cols-2 gap-1 min-h-[400px] lg:min-h-full">
          <img
            src={`${import.meta.env.BASE_URL}images/inside.jpg`}
            alt="Darkline Arts studio interior"
            className="w-full h-full object-cover"
          />
          <img
            src={`${import.meta.env.BASE_URL}images/inside_2.jpg`}
            alt="Darkline Arts studio workspace"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: About content */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-16 lg:py-24">
          <p className="text-gold text-xs uppercase tracking-widest-xl mb-4">
            About the Studio
          </p>

          <h2 className="font-display text-white text-4xl md:text-5xl lg:text-6xl leading-[0.95] mb-8">
            A PRIVATE SPACE<br />
            FOR PERSONAL ART
          </h2>

          <p className="text-gray-400 text-base leading-relaxed mb-10 max-w-md">
            Darkline Arts Tattoo is a private tattoo studio focused on custom designs and a
            personalized experience. Every tattoo is thoughtfully designed and crafted with
            precision, passion, and purpose.
          </p>

          <a
            href="#info"
            className="inline-flex items-center gap-4 px-6 py-3 border border-white/20 text-white uppercase text-sm tracking-widest-xl font-medium hover:border-gold hover:text-gold transition-all duration-300 group w-fit"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('info')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Learn More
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
    </section>
  );
}

export default AboutSection;
