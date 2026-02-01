import React, { useEffect } from 'react';
import { useAppContext } from '../../context/AppContext';
import AccentDivider from '../common/AccentDivider';

const teamMembers = [
  {
    name: 'John Doe',
    role: 'Founder & CEO',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    description:
      'John is the visionary behind our company, with over 15 years of experience in the laundry industry.',
  },
  {
    name: 'Jane Smith',
    role: 'Head of Operations',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    description:
      'Jane ensures smooth daily operations, bringing efficiency and excellence to every process.',
  },
  {
    name: 'Peter Jones',
    role: 'Customer Relations Manager',
    image: 'https://randomuser.me/api/portraits/men/47.jpg',
    description:
      'Peter is dedicated to customer satisfaction, always ready to assist with a friendly smile.',
  },
];

const TeamSection = () => {
  const { setDividerForSection } = useAppContext();
  const sectionId = 'team';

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
          Meet Our <span className="text-cyan-600">Team</span>
        </h1>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <img
                className="w-40 h-40 rounded-full mx-auto mb-6 object-cover shadow-lg border-4 border-cyan-100"
                src={member.image}
                alt={member.name}
              />
              <h3 className="text-2xl font-bold text-blue-900 mb-2">{member.name}</h3>
              <p className="text-cyan-600 font-semibold mb-4">{member.role}</p>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
