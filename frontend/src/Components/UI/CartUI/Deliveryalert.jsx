import React from 'react';

const Deliveryalert = ({ minAmount, currentSubtotal }) => {
  const amountShort = minAmount - (currentSubtotal || 0);

  if (amountShort <= 0) return null;

  return (
    <div className="px-4 mb-4 flex flex-col items-center animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Exclamation Icon Wrap */}
      <div className="z-10 -mb-2">
        <div className="bg-[#1F2937] rounded-full w-10 h-10 flex items-center justify-center border-[3px] border-white shadow-md">
          <span className="text-white font-bold text-2xl">!</span>
        </div>
      </div>

      {/* Alert Body */}
      <div className="relative bg-[#1F2937] text-white rounded-lg w-full py-4 px-3 flex flex-col items-center shadow-lg">
        {/* Triangle Pointer */}
        <div 
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 
          border-l-[10px] border-l-transparent 
          border-r-[10px] border-r-transparent 
          border-b-[10px] border-b-[#1F2937]" 
        />
        
        <p className="text-[15px] font-semibold text-center leading-tight">
          Minimum delivery is £{minAmount}, You must 
          <br />
          Spend <span className="text-[#E63946] underline decoration-1 underline-offset-4">
            £{amountShort.toFixed(2)} more
          </span> for the checkout!
        </p>
      </div>
    </div>
  );
};

export default Deliveryalert;
