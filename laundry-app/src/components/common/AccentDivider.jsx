import React from 'react';
import { useAppContext } from '../../context/AppContext';

const AccentDivider = ({ sectionId = 'default', className = '' }) => {
  const { getDividerForSection } = useAppContext();
  
  // Get settings for this specific section from context
  const { align, position } = getDividerForSection(sectionId);
  
  // Determine flex justify class based on alignment
  const justifyClass = 
    align === 'left' ? 'justify-start' : 
    align === 'right' ? 'justify-end' : 
    'justify-center';
  
  // Determine margin based on position
  const marginClass = position === 'top' ? 'mb-6' : 'mt-6';
  
  return (
    <div className={`flex ${justifyClass} gap-3 ${marginClass} ${className}`}>
      <div className="w-6 h-6 bg-blue-400 rotate-45 transition-transform hover:scale-110 cursor-pointer"></div>
      <div className="w-6 h-6 bg-cyan-400 rotate-45 transition-transform hover:scale-110 cursor-pointer"></div>
      <div className="w-6 h-6 bg-blue-300 rotate-45 transition-transform hover:scale-110 cursor-pointer"></div>
      <div className="w-6 h-6 bg-sky-400 rotate-45 transition-transform hover:scale-110 cursor-pointer"></div>
    </div>
  );
};

export default AccentDivider;
