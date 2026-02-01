import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const MissionVisionSection = () => {
  const { setDividerForSection } = useAppContext();
  const sectionId = 'missionVision';

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top');
  }, [setDividerForSection]);

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-20 md:py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Accent Divider */}
        <AccentDivider sectionId={sectionId} />

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight mb-12">
          Our <span className="text-cyan-600">Mission</span> & <span className="text-cyan-600">Vision</span>
        </h1>

        {/* Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Mission Card */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl sm:text-3xl font-semibold text-cyan-600 mb-6">Our Mission</h3>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              To provide exceptional laundry services that exceed customer expectations,
              using eco-friendly practices and innovative technology to ensure convenience,
              quality, and sustainability.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-2xl shadow-xl p-10 hover:shadow-2xl transition-shadow duration-300">
            <h3 className="text-2xl sm:text-3xl font-semibold text-cyan-600 mb-6">Our Vision</h3>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              To be the leading laundry service provider, recognized for our commitment
              to customer satisfaction, environmental responsibility, and community engagement.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
