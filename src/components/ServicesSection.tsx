import { 
  IconScissors, 
  IconLeaf, 
  IconTree, 
  IconShovel, 
  IconDroplet,
  IconTrees,
  IconPlant2,
  IconTrowel
} from '@tabler/icons-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard = ({ icon, title, description }: ServiceCardProps) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
      <div 
        className="w-16 h-16 rounded-lg flex items-center justify-center mb-6"
        style={{ backgroundColor: 'var(--color-light-green)' }}
      >
        <div style={{ color: 'var(--color-primary-green)' }}>
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--color-dark-gray)' }}>
        {title}
      </h3>
      <p className="mb-4 leading-relaxed text-justify" style={{ color: 'var(--color-medium-gray)' }}>
        {description}
      </p>
      <button 
        className="text-sm font-semibold hover:underline"
        style={{ color: 'var(--color-primary-green)' }}
      >
        Learn More →
      </button>
    </div>
  );
};

const ServicesSection = () => {
  const services = [
    {
      icon: <IconScissors size={32} strokeWidth={2} />,
      title: 'Tree Trimming',
      description: 'Precision pruning for health and aesthetics. Our expert arborists ensure your trees maintain their natural beauty while promoting healthy growth.',
    },
    {
      icon: <IconLeaf size={32} strokeWidth={2} />,
      title: 'Lawn Cleaning',
      description: 'Professional lawn maintenance services to keep your outdoor spaces pristine. From debris removal to seasonal cleanup.',
    },
    {
      icon: <IconTree size={32} strokeWidth={2} />,
      title: 'Palm Cleaning',
      description: 'Specialized palm tree care including frond removal, shaping, and pollination services for Date and California palms.',
    },
    {
      icon: <IconPlant2 size={32} strokeWidth={2} />,
      title: 'Landscape Gardening',
      description: 'Complete landscape design and maintenance solutions to transform your outdoor environment into a paradise.',
    },
    {
      icon: <IconTrees size={32} strokeWidth={2} />,
      title: 'Tree Removal',
      description: 'Safe and efficient tree removal services with complete waste disposal. We handle trees of all sizes with care.',
    },
    {
      icon: <IconShovel size={32} strokeWidth={2} />,
      title: 'Yard Maintenance',
      description: 'Comprehensive yard care including weeding, mulching, and seasonal maintenance to keep your property looking its best.',
    },
    {
      icon: <IconTrowel size={32} strokeWidth={2} />,
      title: 'Plant Installation',
      description: 'Expert plant selection and installation services. We help you choose the right plants for Dubai climate.',
    },
    {
      icon: <IconDroplet size={32} strokeWidth={2} />,
      title: 'Irrigation Systems',
      description: 'Design, installation, and maintenance of efficient irrigation systems to keep your landscape healthy and water-wise.',
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24" style={{ backgroundColor: 'var(--color-light-gray)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: 'var(--color-dark-gray)' }}>
            Our Comprehensive Gardening Solutions
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-justify" style={{ color: 'var(--color-medium-gray)' }}>
            From tree care to complete landscape transformation, we provide full-service solutions for residential and commercial properties
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block px-8 py-4 rounded-lg" style={{ backgroundColor: 'var(--color-light-green)' }}>
            <p className="text-xl font-bold" style={{ color: 'var(--color-dark-gray)' }}>
              Transform Your Outdoor Space – Contact Us Today!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
