import React from 'react';

const AboutSection = () => (
  <section className="py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative">
    <div className="container mx-auto px-6 relative">

      {/* Decorative Diamond Line - Moved Up & Left Aligned */}
      {/* <div className="absolute -top-10 left-6 flex gap-3">
        <div className="w-6 h-6 bg-blue-400 rotate-45"></div>
        <div className="w-6 h-6 bg-cyan-400 rotate-45"></div>
        <div className="w-6 h-6 bg-blue-300 rotate-45"></div>
        <div className="w-6 h-6 bg-sky-400 rotate-45"></div>
      </div> */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-8">
         {/* <AccentDivider sectionId={sectionId} className="mb-0" /> */}
        {/* Left Side - Content */}
        <div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-6 leading-tight">
            Why Choose <span className="text-cyan-600">Sparkle Wash?</span>
          </h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            At Sparkle Wash, we redefine laundry care with cutting-edge technology and expert attention. 
            Whether it’s your daily wear or your finest outfits — every piece gets the sparkle it deserves.
          </p>

          <div className="space-y-6">
            <FeaturePoint
              icon="hands-helping"
              color="cyan"
              title="Expert Care"
              description="Handled by trained professionals who treat every fabric with love and precision."
            />
            
            <FeaturePoint
              icon="clock"
              color="blue"
              title="Fast Service"
              description="Enjoy same-day or next-day delivery — perfectly clean, folded, and on time."
            />
            
            <FeaturePoint
              icon="recycle"
              color="green"
              title="Eco Smart"
              description="We use water-efficient systems and biodegradable detergents to protect the planet."
            />
          </div>
        </div>

        {/* Right Side - Image + Rating */}
        <div className="relative flex justify-center items-center">
          <div className="w-full max-w-md lg:max-w-lg">
            <img
              src="https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1350&q=80"
              alt="Professional Laundry Service"
              className="rounded-2xl shadow-2xl w-full h-[420px] object-cover object-center"
            />
            <div className="absolute bottom-4 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-lg text-gray-900 mb-1">
                    Trusted by 12,000+ Happy Customers
                  </h4>
                  <RatingStars rating={5} />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
);

const FeaturePoint = ({ icon, color, title, description }) => {
  const bgColorClass = `bg-${color}-100`;
  const textColorClass = `text-${color}-600`;

  return (
    <div className="flex items-start">
      <div className={`w-12 h-12 ${bgColorClass} rounded-full flex items-center justify-center shrink-0`}>
        <i className={`fas fa-${icon} ${textColorClass} text-lg`}></i>
      </div>
      <div className="ml-4">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

const RatingStars = ({ rating }) => (
  <div className="flex items-center gap-1 text-yellow-500">
    {[...Array(5)].map((_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}
      ></i>
    ))}
    <span className="ml-2 text-gray-700 font-medium">{rating}/5 Rating</span>
  </div>
);

export default AboutSection;
