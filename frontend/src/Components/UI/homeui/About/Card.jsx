import React from "react";

const Card = ({ text, image, para ,className}) => {
  return (
    <>
      <section className={`max-w-[238px] w-full  max-h-[285px] py-8 rounded-[12px] bg-[#E5E7EB] ${className}` }>
        <h2 className="font-poppins text-center font-bold text-[18px] text-[#1F2937]">{text}</h2>
        <img className="max-w-[128px] min-h-[128px] ml-[55px] mt-[14px] " src={image} alt="image" />
        <p className="font-poppins font-medium text-[16px] leading-[25px] mt-[5px] tracking-[-0.02em] text-center">{para}</p>
      </section>
    </>
  );
};

export default Card;

