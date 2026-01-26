import { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface PortfolioItem {
  image: string;
  caption: string;
  attribution: string;
}

const PortfolioSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true, 
    align: 'center',
    containScroll: 'trimSnaps',
    skipSnaps: false,
    dragFree: false
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const portfolioItems: PortfolioItem[] = [
    {
      image: '/1.jpeg',
      caption: 'Professional Lawn Care & Design',
      attribution: 'Dubai Residential Garden',
    },
    {
      image: '/2.jpeg',
      caption: 'Expert Palm Tree Trimming',
      attribution: 'Luxury Villa Maintenance',
    },
    {
      image: '/3.jpeg',
      caption: 'Irrigation System Installation',
      attribution: 'Premium Landscape Project',
    },
    {
      image: '/4.jpeg',
      caption: 'Complete Garden Makeover',
      attribution: 'Manicured Outdoor Space',
    },
    {
      image: '/5.jpeg',
      caption: 'Hardscape & Softscape Specialist',
      attribution: 'Modern Villa Garden',
    },
  ];

  const onSelect = (api: any) => {
    setActiveIndex(api.selectedScrollSnap());
  };

  const handleDotClick = (index: number) => {
    if (emblaApi) {
      emblaApi.scrollTo(index);
    }
  };

  useEffect(() => {
    if (emblaApi) {
      setScrollSnaps(emblaApi.scrollSnapList());
      const selectHandler = () => onSelect(emblaApi);
      emblaApi.on('select', selectHandler);
      emblaApi.on('reInit', () => setScrollSnaps(emblaApi.scrollSnapList()));
      return () => {
        emblaApi.off('select', selectHandler);
      };
    }
  }, [emblaApi]);

  // Auto-play carousel every 4 seconds
  useEffect(() => {
    if (!emblaApi) return;

    const autoplay = () => {
      const currentIndex = emblaApi.selectedScrollSnap();
      const nextIndex = (currentIndex + 1) % scrollSnaps.length;
      if (scrollSnaps.length > 0) {
        emblaApi.scrollTo(nextIndex);
      }
    };

    const interval = setInterval(autoplay, 4000);
    return () => clearInterval(interval);
  }, [emblaApi, scrollSnaps.length]);

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: 'var(--color-dark-gray)' }}>
            Our Work Portfolio
          </h2>
          <p className="text-lg max-w-3xl mx-auto mb-8 text-justify" style={{ color: 'var(--color-medium-gray)' }}>
            Explore our gallery of beautifully maintained landscapes and expertly trimmed trees across Dubai
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="mb-8 -mx-4 sm:-mx-6 lg:-mx-8">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {portfolioItems.map((item, index) => {
                const isFirst = index === 0;
                const isLast = index === portfolioItems.length - 1;
                return (
                  <div 
                    key={index} 
                    className={`flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 ${
                      isFirst ? 'pl-4 sm:pl-6 lg:pl-8 pr-2 sm:pr-3 lg:pr-4' : 
                      isLast ? 'pl-2 sm:pl-3 lg:pl-4 pr-4 sm:pr-6 lg:pr-8' : 
                      'px-2 sm:px-3 lg:px-4'
                    }`}
                  >
                    <div className="relative group overflow-hidden rounded-xl shadow-lg h-full">
                      <img
                        src={item.image}
                        alt={`${item.caption} - ${item.attribution}`}
                        className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="text-lg font-bold mb-2" style={{ color: 'white' }}>{item.caption}</h3>
                          <p className="text-sm opacity-90" style={{ color: 'white' }}>{item.attribution}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${index === activeIndex ? 'w-8' : ''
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
