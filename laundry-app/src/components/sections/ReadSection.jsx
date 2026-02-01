import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const ReadSection = () => {
  const { setDividerForSection, openBookingModal } = useAppContext();
  const sectionId = 'read';

  useEffect(() => {
    setDividerForSection(sectionId, 'left', 'top');
  }, [setDividerForSection]);

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 flex items-center justify-center py-20 md:py-24 px-6">
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Accent Divider */}
            <AccentDivider sectionId={sectionId} className="mb-0" />

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight">
              Your Clothes,<br className="hidden sm:block" />
              <span className="text-cyan-600">Fresh. Clean. Ready.</span>
            </h1>

            {/* Description */}
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-md">
              Discover the joy of perfectly cleaned laundry — fast, eco-friendly, and delivered straight to your door. Because you deserve more than just clean clothes.
            </p>

            {/* CTA Button */}
            <button onClick={openBookingModal} className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 px-10 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Schedule Pickup
            </button>
          </div>

          {/* Right Image */}
          <div className="relative h-96 sm:h-[450px] lg:h-[520px] flex items-center justify-center order-1 lg:order-2">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-300 rounded-3xl opacity-60 transform -skew-y-3"></div>
            <div className="relative z-10 w-full h-full flex items-center justify-center px-4">
              <img
                src="https://i2.obozrevatel.com/gallery/2024/4/9/satisfied-bearded-red-haired-man-makes-okay-gesture-shows-approval-sig.jpg"
                alt="Laundry Service"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReadSection;
