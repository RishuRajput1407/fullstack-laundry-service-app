import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const AboutHeroSection = () => {
  const { setDividerForSection } = useAppContext();
  const sectionId = 'aboutHero';

  useEffect(() => {
    setDividerForSection(sectionId, 'left', 'top');
  }, [setDividerForSection]);

  return (
    <section
      id="about"
      className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden py-20 md:py-24 px-6 mt-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Text Content */}
        <div className="space-y-8 order-2 lg:order-1">
          {/* Accent Divider */}
          <AccentDivider sectionId={sectionId} className="mb-0" />

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight">
            About <span className="text-cyan-600">Me</span>
          </h1>

          {/* Description */}
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-md">
            Donec porttitor, enim ut dapibus lobortis, lectus sem tincidunt dui, eget ornare lectus ex non
            libero. Nam rhoncus diam ultrices porttitor laoreet. Ut mollis fermentum ex, vel viverra lorem
            volutpat sodales. In ornare porttitor odio sit amet laoreet. Sed laoreet, nulla a posuere
            ultrices, purus nulla tristique turpis, hendrerit rutrum augue quam ut est.
          </p>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            Learn More
          </button>
        </div>

        {/* Right Image */}
        <div className="relative h-96 sm:h-[450px] lg:h-[520px] flex items-center justify-center order-1 lg:order-2">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-3xl opacity-60 transform -skew-y-3"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center px-4">
            <img
              src="https://cdn.pixabay.com/photo/2016/03/23/04/01/woman-1274056_960_720.jpg"
              alt="About Me"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;
