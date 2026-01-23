import { IconPhone } from '@tabler/icons-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-white'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img
              src="/logo.jpeg"
              alt="Tree Trimming Team Dubai Logo"
              className="h-12 w-12 sm:h-14 sm:w-14 object-contain rounded-lg transition-transform duration-300 group-hover:scale-110"
            />
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold leading-tight" style={{ color: 'var(--color-primary-green)' }}>
              Tree Trimming <br className="hidden sm:block md:hidden" /> Team Dubai
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-base font-medium hover:text-(--color-primary-green) transition-colors">
              Home
            </a>
            <a href="#services" className="text-base font-medium hover:text-(--color-primary-green) transition-colors">
              Services
            </a>
            <a href="#portfolio" className="text-base font-medium hover:text-(--color-primary-green) transition-colors">
              Portfolio
            </a>
            <a href="#about" className="text-base font-medium hover:text-(--color-primary-green) transition-colors">
              About Us
            </a>
            <a href="#contact" className="text-base font-medium hover:text-(--color-primary-green) transition-colors">
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <div className="flex items-center">
            <a
              href="tel:0528516400"
              className="flex items-center gap-2 px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white rounded-lg transition-all duration-300 hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: 'var(--color-primary-green)' }}
            >
              <IconPhone size={20} />
              <span className="hidden sm:inline">Call Now: 0528516400</span>
              <span className="sm:hidden">Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
