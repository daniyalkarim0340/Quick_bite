import React from 'react';
import { Clock } from 'lucide-react'; // Example icon for time

const OpenStatusBanner = () => {
  return (
    <div 
      className="hidden lg:flex items-center bg-[#E63946] rounded-[8px] px-8 mb-[21px]"
      style={{ 
        width: '367px', 
        height: '125px',
        opacity: 1
      }}
    >
      {/* Icon Layout */}
      <div 
        className="flex items-center justify-center shrink-0"
        style={{ 
          width: '58px', 
          height: '58px' 
        }}
      >
        <Clock className="text-white" size={40} />
      </div>

      {/* Text Layout */}
      <div 
        className="ml-[21px] flex items-center"
        style={{ 
          width: '171px', 
          height: '66px' 
        }}
      >
        <span 
          className="font-['Poppins'] font-semibold text-[18px] text-white leading-[66px]"
          style={{ letterSpacing: '0%' }}
        >
          Open until 3:00 AM
        </span>
      </div>
    </div>
  );
};

export default OpenStatusBanner;
