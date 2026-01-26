const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/hero-bg.png')`,
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-lg">
          <span className="text-5xl sm:text-6xl lg:text-7xl" style={{ color: 'var(--color-primary-green)' }}>Dream Build</span>
          <span className="text-3xl sm:text-4xl lg:text-5xl text-black block mt-2">Tree Trimming, Pruning & Landscaping</span>
        </h1>
        <p className="text-secondary-green font-semibold tracking-widest uppercase mb-4 text-sm sm:text-base drop-shadow-sm" style={{ color: 'var(--color-light-green)' }}>
          Transforming Outdoor Spaces into Living Beauty
        </p>
        <p className="text-lg sm:text-xl lg:text-2xl text-white mb-8 drop-shadow-md max-w-3xl mx-auto text-justify">
          We provide professional tree trimming, pruning, tree cutting, landscaping, gardening, lawn mowing, and lawn care services—delivering safe, reliable, and beautiful outdoor spaces for homes and businesses.
        </p>
        <a
          href="#contact"
          className="inline-block px-8 py-4 text-lg font-bold text-white rounded-lg shadow-xl transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-2xl"
          style={{ backgroundColor: 'var(--color-primary-green)' }}
        >
          Get a Free Quote
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section >
  );
};

export default Hero;
