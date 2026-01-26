import { IconPhone, IconMenu2, IconX } from '@tabler/icons-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)'); // lg and up
    const handleChange = () => {
      if (media.matches) setIsMenuOpen(false);
    };

    handleChange();
    // Safari fallback
    if ('addEventListener' in media) {
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }
    // @ts-expect-error - older Safari types
    media.addListener(handleChange);
    // @ts-expect-error - older Safari types
    return () => media.removeListener(handleChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((v) => !v);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-white'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img
              src="/new logo.png"
              alt="Tree Trimming Team Dubai Logo"
              className="h-12 w-12 sm:h-16 sm:w-16 object-contain rounded-lg transition-transform duration-300 group-hover:scale-110"
            />
            <div className="flex flex-col">
              <div className="font-bold leading-tight">
                <div className="text-xs sm:text-base md:text-xl lg:text-2xl" style={{ color: 'var(--color-primary-green)' }}>
                  Dream Build
                </div>
                <div className="hidden sm:block text-black text-[10px] sm:text-sm md:text-base lg:text-lg">
                  Tree Trimming, Pruning & Landscaping
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#home" className="text-base font-medium hover:text-[var(--color-primary-green)] transition-colors">
              Home
            </a>
            <a href="#services" className="text-base font-medium hover:text-[var(--color-primary-green)] transition-colors">
              Services
            </a>
            <a href="#portfolio" className="text-base font-medium hover:text-[var(--color-primary-green)] transition-colors">
              Portfolio
            </a>
            <a href="#about" className="text-base font-medium hover:text-[var(--color-primary-green)] transition-colors">
              About Us
            </a>
            <a href="#contact" className="text-base font-medium hover:text-[var(--color-primary-green)] transition-colors">
              Contact
            </a>
          </div>

          {/* CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:0528516400"
              className="hidden sm:flex items-center gap-2 px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold text-white rounded-lg transition-all duration-300 hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: 'var(--color-primary-green)' }}
            >
              <IconPhone size={20} />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              className="lg:hidden p-2 text-gray-600 hover:text-[var(--color-primary-green)] transition-colors"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
            >
              {isMenuOpen ? <IconX size={28} /> : <IconMenu2 size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-nav"
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-lg transition-all duration-300 ease-in-out border-t border-gray-100 ${isMenuOpen ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible -translate-y-4 pointer-events-none'
          }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex flex-col px-4 py-6 space-y-4">
          <a onClick={closeMenu} href="#home" className="text-lg font-medium text-gray-800 hover:text-[var(--color-primary-green)] transition-colors py-2 border-b border-gray-100">
            Home
          </a>
          <a onClick={closeMenu} href="#services" className="text-lg font-medium text-gray-800 hover:text-[var(--color-primary-green)] transition-colors py-2 border-b border-gray-100">
            Services
          </a>
          <a onClick={closeMenu} href="#portfolio" className="text-lg font-medium text-gray-800 hover:text-[var(--color-primary-green)] transition-colors py-2 border-b border-gray-100">
            Portfolio
          </a>
          <a onClick={closeMenu} href="#about" className="text-lg font-medium text-gray-800 hover:text-[var(--color-primary-green)] transition-colors py-2 border-b border-gray-100">
            About Us
          </a>
          <a onClick={closeMenu} href="#contact" className="text-lg font-medium text-gray-800 hover:text-[var(--color-primary-green)] transition-colors py-2 border-b border-gray-100">
            Contact
          </a>
          <a
            onClick={closeMenu}
            href="tel:0528516400"
            className="flex items-center justify-center gap-2 px-6 py-3 mt-4 text-base font-semibold text-white rounded-lg transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: 'var(--color-primary-green)' }}
          >
            <IconPhone size={20} />
            <span>Call Now: 0528516400</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
