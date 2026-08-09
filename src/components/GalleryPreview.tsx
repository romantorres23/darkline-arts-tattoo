import portfolioData from '../data/portfolio.json';

export function GalleryPreview() {
  const artwork = portfolioData.artwork;

  return (
    <section id="gallery" className="bg-primary-bg py-12 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-gold text-xs uppercase tracking-widest-xl mb-2">Gallery</p>
            <h2 className="font-display text-white text-3xl md:text-4xl">RECENT WORK</h2>
          </div>
          <a
            href="#portfolio"
            className="hidden sm:inline-flex items-center gap-3 text-white text-sm uppercase tracking-wider hover:text-gold transition-colors group"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Full Gallery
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

        {/* Horizontal scrolling gallery */}
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 lg:mx-0 lg:px-0">
          {artwork.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[180px] md:w-[200px] aspect-[3/4] rounded-sm overflow-hidden"
            >
              <img
                src={`${import.meta.env.BASE_URL}${item.imageUrl}`}
                alt={item.altText}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Mobile view full gallery link */}
        <a
          href="#portfolio"
          className="sm:hidden inline-flex items-center gap-3 text-white text-sm uppercase tracking-wider hover:text-gold transition-colors group mt-4"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          View Full Gallery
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
    </section>
  );
}

export default GalleryPreview;
