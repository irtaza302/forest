import { IconBrandFacebook, IconBrandInstagram, IconPhone, IconMail } from '@tabler/icons-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="text-white" style={{ backgroundColor: 'var(--color-dark-gray)' }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpeg"
                alt="Tree Trimming Team Dubai"
                className="h-12 w-12 object-contain rounded-lg shadow-lg"
              />
              <h3 className="text-2xl font-bold" style={{ color: 'var(--color-light-green)' }}>
                Tree Trimming <br /> Team Dubai
              </h3>
            </div>
            <p className="text-sm mb-4 text-gray-300 text-justify">
              Your trusted partner for professional tree care and landscaping services in Dubai, UAE.
            </p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📍 Dubai, United Arab Emirates</p>
              <p>🕐 7 Days a Week, 24/7 Emergency Service</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--color-light-green)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-gray-300 hover:text-(--color-light-green) transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-(--color-light-green) transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-300 hover:text-(--color-light-green) transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-(--color-light-green) transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-(--color-light-green) transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--color-light-green)' }}>
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Tree Trimming & Pruning</li>
              <li>Palm Tree Cleaning</li>
              <li>Tree Removal</li>
              <li>Landscape Gardening</li>
              <li>Lawn Maintenance</li>
              <li>Irrigation Systems</li>
            </ul>
pnpm            <div className="mt-6">
              <a 
                href="https://www.google.com/maps" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-gray-400 hover:text-(--color-light-green) transition-colors"
              >
                Find us on Google Maps →
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--color-light-green)' }}>
              Get In Touch
            </h4>
            <div className="space-y-4">
              <a
                href="tel:0528516400"
                className="flex items-center gap-3 text-gray-300 hover:text-(--color-light-green) transition-colors"
              >
                <IconPhone size={20} />
                <span>0528516400</span>
              </a>
              <a
                href="mailto:info@treetrimming.ae"
                className="flex items-center gap-3 text-gray-300 hover:text-(--color-light-green) transition-colors"
              >
                <IconMail size={20} />
                <span>info@treetrimming.ae</span>
              </a>

              {/* Social Media */}
              <div className="pt-4">
                <p className="text-sm mb-3">Follow Us:</p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ backgroundColor: 'var(--color-light-green)' }}
                    aria-label="Facebook"
                  >
                    <IconBrandFacebook size={20} style={{ color: 'var(--color-dark-gray)' }} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ backgroundColor: 'var(--color-light-green)' }}
                    aria-label="Instagram"
                  >
                    <IconBrandInstagram size={20} style={{ color: 'var(--color-dark-gray)' }} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-400">
            © {currentYear} Tree Trimming Team Dubai. All rights reserved. | Professional Tree Care Services in Dubai, UAE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
