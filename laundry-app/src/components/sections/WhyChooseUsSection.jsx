// src/components/About/WhyChooseUsSection.jsx
import React, { useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import AccentDivider from "../common/AccentDivider";

const WhyChooseUsSection = ({ whyChooseData }) => {
  const { setDividerForSection } = useAppContext();
  const sectionId = 'whyChooseUs';

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top');
  }, [setDividerForSection]);

  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Accent Divider */}
        <AccentDivider sectionId={sectionId} />

        {/* Section Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-900 leading-tight mb-12">
          Why <span className="text-cyan-600">Choose Us</span>
        </h1>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {whyChooseData.map((item, index) => (
            <div
              key={index}
              className={`text-center p-10 rounded-2xl shadow-md border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl bg-white`}
            >
              {/* Icon */}
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 bg-gradient-to-r from-${item.color}-500 to-${item.color}-400 text-white shadow-lg`}
              >
                <i className={`${item.icon} text-3xl`}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
