import React, { useEffect } from 'react';
import { useAppContext, BUTTON_STYLES } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const ServicesSection = () => {
  const { setDividerForSection } = useAppContext();
  const sectionId = 'services';

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top');
  }, [setDividerForSection]);

  return (
    <section
      id="services"
      className="py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Accent Divider */}
        <AccentDivider sectionId={sectionId} />

        {/* Section Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight mb-6">
          Sparkle <span className="text-cyan-600">Laundry Care</span>
        </h1>

        <p className="text-gray-700 text-base sm:text-lg max-w-2xl mx-auto mb-16">
          Experience premium laundry and cleaning services — fresh, fast, and flawless.
        </p>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ServiceCard
            title="Premium Wash & Fold"
            description="Gentle wash, perfect fold — your clothes treated with the care they deserve."
            image="https://www.overlakelaundromat.com/static/63c7597c8076055ac6cceb919cb86f3a/b5658/wash-and-fold-banner-image.png"
            features={[
              'Eco-friendly detergents',
              'Soft touch finish',
              'Fresh scent guarantee',
            ]}
          />

          <ServiceCard
            title="Deluxe Dry Cleaning"
            description="Professional dry cleaning for your delicate garments and formal wear."
            image="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1350&q=80"
            features={[
              'Suits & Dresses',
              'Silk & Wool care',
              'Odor & stain removal',
            ]}
          />

          <ServiceCard
            title="Express Laundry"
            description="Need it quick? Get your laundry cleaned, pressed, and delivered in hours."
            image="https://tse1.mm.bing.net/th/id/OIP.JWViIPnOgpK-jf02u6vfqgHaE8?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
            features={[
              'Same-day delivery',
              'Priority care',
              'Real-time tracking',
            ]}
          />
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ title, description, image, features }) => {
  const { openBookingModal } = useAppContext();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
      {/* Image Section */}
      <div className="h-52 relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform hover:scale-110 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/30"></div>
      </div>

      {/* Text Section */}
      <div className="p-8 text-left">
        <h3 className="text-2xl font-bold text-blue-900 mb-3">{title}</h3>
        <p className="text-gray-700 mb-5 leading-relaxed">{description}</p>

        <ul className="space-y-2 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-700">
              <i className="fas fa-check text-cyan-500 mr-2"></i>
              {feature}
            </li>
          ))}
        </ul>

        <button
          onClick={openBookingModal}
          className={`w-full ${BUTTON_STYLES.gradient}`}
        >
          Schedule Pickup
        </button>
      </div>
    </div>
  );
};

export default ServicesSection;
