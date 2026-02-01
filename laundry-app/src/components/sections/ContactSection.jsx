import React, { useState, useEffect } from 'react';
import { useAppContext, BUTTON_STYLES } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const ContactSection = () => {
  const { setDividerForSection } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const sectionId = 'contact';

  useEffect(() => {
    setDividerForSection(sectionId, 'center', 'top');
  }, [setDividerForSection]);
  
  return (
    <section className="py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative">
      <div className="container mx-auto px-6">

      {/* Accent Divider */}
      <AccentDivider sectionId={sectionId} />

      <div className="max-w-4xl mx-auto text-center">
        {/* Section Heading */}
        <h2 className="text-5xl md:text-6xl font-extrabold text-blue-900 mb-6">
          Let’s Keep Your Clothes <span className="text-cyan-600">Fresh & Clean</span>
        </h2>
        <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
          Need assistance with pickup, delivery, or our premium laundry services?  
          Reach out — our friendly team is ready to help you sparkle!
        </p>

        {/* Contact Info */}
        <ContactInfoGrid />

        {/* Contact Form */}
        <ContactForm isOpen={isFormOpen} onToggle={() => setIsFormOpen(!isFormOpen)} />
      </div>
    </div>
  </section>
  );
};

const ContactInfoGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
    <ContactInfoCard
      icon="phone-alt"
      color="blue"
      title="Call Our Team"
      info="+91 98765 43210"
    />

    <ContactInfoCard
      icon="envelope-open-text"
      color="cyan"
      title="Drop an Email"
      info="support@sparklewash.com"
    />

    <ContactInfoCard
      icon="map-marked-alt"
      color="green"
      title="Visit Our Outlet"
      info="45 Clean Street, Mumbai, India"
    />
  </div>
);

const ContactInfoCard = ({ icon, color, title, info }) => {
  const bgColorClass = `bg-${color}-100`;
  const textColorClass = `text-${color}-600`;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
      <div
        className={`w-14 h-14 ${bgColorClass} rounded-full flex items-center justify-center mx-auto mb-4`}
      >
        <i className={`fas fa-${icon} ${textColorClass} text-2xl`}></i>
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{info}</p>
    </div>
  );
};

const ContactForm = ({ isOpen, onToggle }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
    {!isOpen ? (
      <div className="text-center">
        <button
          onClick={onToggle}
          type="button"
          className={BUTTON_STYLES.primary}
        >
          Open Contact Form
        </button>
      </div>
    ) : (
      <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submitted!'); }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
        />
      </div>

      {/* Mobile Number Field */}
      <input
        type="tel"
        placeholder="Mobile Number"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
      />

      <input
        type="text"
        placeholder="Subject"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
      />

      <textarea
        placeholder="Your Message"
        rows="4"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 outline-none"
      ></textarea>

        <div className="flex gap-4">
          <button
            type="submit"
            className={`flex-1 ${BUTTON_STYLES.primary}`}
          >
            Request a Callback
          </button>
          <button
            type="button"
            onClick={onToggle}
            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </form>
    )}
  </div>
);

export default ContactSection;
