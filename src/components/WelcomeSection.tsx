const WelcomeSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: 'var(--color-dark-gray)' }}>
              Welcome to Our Tree Care Services
            </h2>
            <div className="w-20 h-1 rounded" style={{ backgroundColor: 'var(--color-primary-green)' }}></div>
            <p className="text-lg leading-relaxed text-justify" style={{ color: 'var(--color-medium-gray)' }}>
              At Tree Trimming Team Dubai, we are your trusted experts in comprehensive tree care and landscaping solutions.
              Our skilled professionals specialize in precision pruning, tree trimming, and complete tree maintenance services
              designed to enhance the health and beauty of your outdoor spaces.
            </p>
            <p className="text-lg leading-relaxed text-justify" style={{ color: 'var(--color-medium-gray)' }}>
              We offer a full range of services including plant removal, fertilizing, pesticide control, palm pollination,
              shaving, shaping, and waste disposal. Our expertise covers all tree varieties including Date Palm, California Palm,
              Damas, Eucalyptus, and more. Whether you need routine maintenance or emergency tree services, we deliver excellence
              with every project.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-primary-green)' }}></div>
                <span className="font-semibold">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-primary-green)' }}></div>
                <span className="font-semibold">24/7 Emergency Service</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-primary-green)' }}></div>
                <span className="font-semibold">Expert Team</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/18355077/pexels-photo-18355077.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional tree trimmer working on palm tree - Riku Keto on Pexels"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div
              className="absolute -bottom-6 -left-6 w-48 h-48 rounded-2xl opacity-20 -z-10"
              style={{ backgroundColor: 'var(--color-light-green)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
