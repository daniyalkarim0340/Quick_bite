import React from "react";
import image1 from "../../../../assets/homeassets/homehero/LOGO_1.png";
import image2 from "../../../../assets/homeassets/odercards/Screenshot from 2026-01-27 13-49-04.png";
import image3 from "../../../../assets/homeassets/odercards/friends-laughing-using-mobiles 2.png";
import Button from "../../Button";
import image9 from "../../../../assets/homeassets/odercards/Vector (6).png";

const Menu = () => {
  return (
    <>
      {/* DESKTOP VIEW - Added 'hidden lg:flex' */}
      <section className="hidden lg:flex max-w-[1533px] max-h-[661px] mx-auto items-center gap-10 relative bg-[#E5E7EB] mt-[44px] rounded-[12px] ">
        {/* Left Image */}
        <div className="max-w-[832px] max-h-[651px] relative z-46 overflow-visible">
          <img
            src={image3}
            alt="Order App"
            className="w-full h-auto object-cover rounded-xl lg:ml-2"
          />
        </div>

        {/* Right Content */}
        <div className="flex flex-col justify-center flex-1">
          {/* Heading */}
          <div className="flex items-start gap-2 -ml-26">
            <img src={image1} alt="Order UK" className="w-[268px] h-[66px] " />
            <span className="font-poppins font-bold text-[68px] leading-[100%] tracking-[-0.06em] text-[#1F2937]">
              ing
            </span>
            <h1 className="font-poppins font-bold text-[68px] leading-[100%] tracking-[-0.06em] text-[#1F2937]">
              is more
            </h1>
          </div>

          {/* Pill Button Background */}
          <div className="w-[878px] h-[90px] bg-[#1F2937] rounded-[120px] flex items-end justify-end px-21 -ml-[290px] z-10 relative mt-6">
            <p className="font-poppins font-medium text-[54px] tracking-[-0.06em] text-[#E63946]">
              Personalised <span className="text-white">& Instant</span>
            </p>
          </div>

          <p className="mt-6 font-poppins font-normal text-[18px] lg:text-[24px] leading-snug tracking-[-0.06em] text-black text-center lg:text-left w-full lg:w-[488px]">
            Download the Order.uk app for faster ordering
          </p>

          <div className="flex flex-row gap-4 mt-6 justify-center lg:justify-start lg:ml-7 pb-6 lg:pb-0">
            <Button
              onClick={() => alert("Navigating to Browse Menu!")}
              img={image9}
              btnclass="w-[206px] h-[61px] items-center justify-center rounded-[4px] bg-[#000000]"
              imgclass="w-[150px] h-[45px] ml-6"
            />
            <Button
              onClick={() => alert("Navigating to Browse Menu!")}
              img={image2}
              btnclass="w-[206px] h-[61px] flex items-center justify-center rounded-[4px] bg-[#000000]"
              imgclass="w-[150px]"
            />
          </div>
        </div>
      </section>

      {/* MOBILE & TABLET VIEW - Added 'flex lg:hidden' */}
      <section className="flex lg:hidden flex-col items-center bg-[#E5E7EB] mt-10 mx-4 p-6 rounded-[12px] text-center">
        {/* Logo and Heading */}
        <div className="flex flex-wrap items-center justify-center gap-1">
<img 
  src={image1} 
  alt="QuickBite Logo" 
  className="w-[268px] h-[66px] object-contain" 
/>
     <h1 className="font-poppins font-bold text-[32px] tracking-tight text-[#1F2937]">
            ing is more
          </h1>
        </div>

        {/* Highlighted Text */}
        <div className="mt-4">
          <p className="font-poppins font-bold text-[28px] tracking-tight">
            <span className="text-[#E63946]">Personalised</span> <br />
            <span className="text-[#1F2937]"> & Instant</span>
          </p>
        </div>

        <p className="mt-4 font-poppins font-normal text-[16px] text-gray-800">
          Download the Order.uk app for faster ordering
        </p>

        {/* Store Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full max-w-[400px]">
          <Button
            img={image9}
            btnclass="w-full h-[55px] bg-black rounded-lg flex items-center justify-center"
            imgclass="w-[120px] h-auto"
          />
          <Button
            img={image2}
            btnclass="w-full h-[55px] bg-black rounded-lg flex items-center justify-center"
            imgclass="w-[120px] h-auto"
          />
        </div>

        {/* Image at the bottom */}
        <div className="mt-8 w-full flex justify-center">
          <img src={image3} alt="Order App" className="w-full max-w-[350px] h-auto object-contain" />
        </div>
      </section>
    </>
  );
};

export default Menu;
