import { useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface PortfolioItem {
  image: string;
  caption: string;
  attribution: string;
}

const PortfolioSection = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' });
  const [activeIndex, setActiveIndex] = useState(0);

  const portfolioItems: PortfolioItem[] = [
    {
      image: 'https://images.unsplash.com/photo-1583938716034-8f2c5c4da74a?crop=entropy&cs=srgb&fm=jpg&w=800',
      caption: 'Beautifully Shaped Palms in Arabian Ranches',
      attribution: 'Louie Nicolo Nimor on Unsplash',
    },
    {
      image: 'https://images.pexels.com/photos/13547109/pexels-photo-13547109.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Vibrant Palm Trees - Professional Trimming',
      attribution: 'Murat Halıcı on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/8092394/pexels-photo-8092394.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Elegant Villa with Manicured Lawn',
      attribution: 'Max Vakhtbovych on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/10647324/pexels-photo-10647324.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Luxury Dubai Villa with Perfect Landscaping',
      attribution: 'Abid Ali on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/27706929/pexels-photo-27706929.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Close-up Palm Tree Maintenance',
      attribution: 'Hakan Kayahan on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/9029162/pexels-photo-9029162.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Professional Lawn Care Service in Action',
      attribution: 'Makrufin Muhammad on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/8143675/pexels-photo-8143675.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Spacious Mansion with Pristine Pool & Garden',
      attribution: 'Max Vakhtbovych on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/14036437/pexels-photo-14036437.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Elegant Resort Garden with Water Features',
      attribution: 'Quang Nguyen Vinh on Pexels',
    },
    {
      image: 'https://images.unsplash.com/photo-1552589252-70f32f048b36?crop=entropy&cs=srgb&fm=jpg&w=800',
      caption: 'Green Leaf Palm Trees Near Buildings',
      attribution: 'Vangelis Kovu on Unsplash',
    },
    {
      image: 'https://images.pexels.com/photos/7174105/pexels-photo-7174105.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Beautiful Luxury Villa Surrounded by Garden',
      attribution: 'Max Vakhtbovych on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/12124892/pexels-photo-12124892.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Windmill Palm Tree Against Blue Sky',
      attribution: 'Vladimir Srajber on Pexels',
    },
    {
      image: 'https://images.pexels.com/photos/34168066/pexels-photo-34168066.jpeg?auto=compress&cs=tinysrgb&w=800',
      caption: 'Lush Date Palm Tree in Garden',
      attribution: 'Shariar Tawsif on Pexels',
    },
  ];

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: 'var(--color-dark-gray)' }}>
            Our Work Portfolio
          </h2>
          <p className="text-lg max-w-3xl mx-auto mb-8" style={{ color: 'var(--color-medium-gray)' }}>
            Explore our gallery of beautifully maintained landscapes and expertly trimmed trees across Dubai
          </p>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden mb-8" ref={emblaRef}>
          <div className="flex gap-6">
            {portfolioItems.map((item, index) => (
              <div key={index} className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                <div className="relative group overflow-hidden rounded-xl shadow-lg">
                  <img
                    src={item.image}
                    alt={`${item.caption} - ${item.attribution}`}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-lg font-bold mb-2">{item.caption}</h3>
                      <p className="text-sm opacity-80">{item.attribution}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {portfolioItems.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8' : ''
              }`}
              style={{ 
                backgroundColor: index === activeIndex ? 'var(--color-primary-green)' : 'var(--color-light-green)' 
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Quote */}
        <div className="text-center">
          <p className="text-2xl italic font-light" style={{ color: 'var(--color-primary-green)' }}>
            "Beauty Once Seen is Never Lost."
          </p>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
