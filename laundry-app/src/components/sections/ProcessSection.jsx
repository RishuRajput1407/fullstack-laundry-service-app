import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const ProcessSection = () => {
  const { openBookingModal, setDividerForSection } = useAppContext();
  const sectionId = 'process';

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top');
  }, [setDividerForSection]);
  
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* Accent Divider */}
          <AccentDivider sectionId={sectionId} />

          <h2 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-6">
            Our Simple <span className="text-cyan-600">Laundry Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We’ve made it easy — from pickup to delivery, your clothes get the care they deserve.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <ProcessStep
            icon="clipboard-check"
            bgColor="bg-blue-100"
            textColor="text-blue-600"
            title="1. Schedule Pickup"
            description="Choose your preferred date and time for us to collect your laundry."
          />

          <ProcessStep
            icon="hand-holding"
            bgColor="bg-cyan-100"
            textColor="text-cyan-600"
            title="2. We Collect"
            description="Our delivery agent arrives right at your doorstep for a hassle-free pickup."
          />

          <ProcessStep
            icon="tshirt"
            bgColor="bg-green-100"
            textColor="text-green-600"
            title="3. Expert Cleaning"
            description="Your garments are washed, dry-cleaned, and pressed using premium products."
          />

          <ProcessStep
            icon="smile"
            bgColor="bg-yellow-100"
            textColor="text-yellow-600"
            title="4. Delivered Fresh"
            description="We deliver your clean, fresh clothes folded and ready to wear — right on time!"
          />
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <button
            onClick={openBookingModal}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-4 px-10 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Schedule Your First Pickup
          </button>
        </div>
      </div>
    </section>
  );
};

const ProcessStep = ({ icon, bgColor, textColor, title, description }) => (
  <div className="text-center p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all duration-300">
    <div className={`w-20 h-20 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
      <i className={`fas fa-${icon} ${textColor} text-3xl`}></i>
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default ProcessSection;
