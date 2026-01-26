import { IconStarFilled } from '@tabler/icons-react';
import { useState, useEffect } from 'react';

interface StatBadgeProps {
  value: string;
  label: string;
}

const StatBadge = ({ value, label }: StatBadgeProps) => {
  return (
    <div className="flex flex-col items-center">
      <div 
        className="w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-xl mb-4"
        style={{ backgroundColor: 'var(--color-primary-green)' }}
      >
        <div className="text-3xl font-bold text-white">{value}</div>
        <div className="text-sm text-white/90 text-center px-2">{label}</div>
      </div>
    </div>
  );
};

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
}

const Testimonial = ({ quote, author, role }: TestimonialProps) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <IconStarFilled key={i} size={20} style={{ color: '#FFA500' }} />
        ))}
      </div>
      <p className="text-lg mb-6 leading-relaxed italic text-justify" style={{ color: 'var(--color-dark-gray)' }}>
        "{quote}"
      </p>
      <div>
        <p className="font-bold text-lg" style={{ color: 'var(--color-dark-gray)' }}>{author}</p>
        <p className="text-sm" style={{ color: 'var(--color-medium-gray)' }}>{role}</p>
      </div>
    </div>
  );
};

const AboutTeamSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: 'The tree trimming team did an amazing job! They were professional, efficient, and left my garden looking absolutely beautiful. Highly recommended for anyone in Dubai!',
      author: 'Malik Muhammad Umer',
      role: 'CEO, Residential Client',
    },
    {
      quote: 'Outstanding service from start to finish. The team was knowledgeable, punctual, and very careful with our property. Our palm trees have never looked better!',
      author: 'Muhammad Irfan Daha',
      role: 'Manager, Commercial Property',
    },
  ];

  // Auto-change testimonials every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="about" className="py-16 lg:py-24" style={{ backgroundColor: 'var(--color-light-gray)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: 'var(--color-dark-gray)' }}>
            Expert Tree Trimming Team
          </h2>
          <div className="w-20 h-1 mx-auto rounded mb-8" style={{ backgroundColor: 'var(--color-primary-green)' }}></div>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed text-justify" style={{ color: 'var(--color-medium-gray)' }}>
            Our dedication to excellence sets us apart. With years of experience in tree care and landscaping, 
            our certified arborists use state-of-the-art equipment and follow strict safety protocols to deliver 
            outstanding results. We take pride in transforming outdoor spaces while ensuring the health and 
            longevity of every tree we touch.
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12 mb-20">
          <StatBadge value="7000+" label="Projects Completed" />
          <StatBadge value="1000+" label="Satisfied Clients" />
          <StatBadge value="15+" label="Years Experience" />
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl lg:text-3xl font-bold text-center mb-12" style={{ color: 'var(--color-dark-gray)' }}>
            What Our Clients Say
          </h3>

          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-opacity duration-500 ${
                  index === activeTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0'
                }`}
              >
                <Testimonial {...testimonial} />
              </div>
            ))}
          </div>

          {/* Testimonial Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial ? 'w-8' : ''
                }`}
                style={{ 
                  backgroundColor: index === activeTestimonial ? 'var(--color-primary-green)' : 'var(--color-light-green)' 
                }}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTeamSection;
