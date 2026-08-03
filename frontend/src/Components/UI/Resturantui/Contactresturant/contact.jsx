import React from "react";
import { useTranslation } from "react-i18next";
import { MapPin, ClipboardList, Clock } from "lucide-react";
import data from "./card.json";

const Contact = ({ classname = "" }) => {
  const { t } = useTranslation();
  
  const getDayKey = (day) => {
    return day.toLowerCase();
  };

  return (
    <>
      {/* ================= SM (MOBILE) ================= */}
      <div className={`${classname} block md:hidden w-full px-4 mb-10`}>
        <div className="bg-[#FAFAFA] shadow-[19px_4px_14px_rgba(0,0,0,0.12)] overflow-hidden flex flex-col px-4 py-4">
          <div className="p-5 font-poppins border-b border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={24} />
              <h2 className="text-[18px] font-bold">{t("home.contact.deliveryInfo")}</h2>
            </div>
            <div className="space-y-2 text-[14px] font-normal">
              {data.delivery.hours.map((item, idx) => (
                <p key={idx}><span>{t(`home.days.${getDayKey(item.day)}`)}:</span> {item.time}</p>
              ))}
              <p className="pt-2">{t("home.contact.estimatedTime", { time: data.delivery.estimatedTime })}</p>
            </div>
          </div>

          <div className="p-5 font-poppins border-b border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <ClipboardList size={24} />
              <h2 className="text-[18px] font-bold">{t("home.contact.contactInfo")}</h2>
            </div>
            <p className="text-[14px] text-gray-700 mb-4 font-normal leading-[22px]">{t("home.contact.disclaimer")}</p>
            <div className="space-y-3 text-[14px] font-normal">
              <div><p>{t("home.contact.phoneNumber")}</p><p>{data.contact.phone}</p></div>
              <div><p>{t("home.contact.website")}</p><a href={data.contact.website} className="underline break-all">{data.contact.website}</a></div>
            </div>
          </div>

          <div className="bg-[#1F2937] text-white p-5 font-poppins">
            <div className="flex items-center gap-3 mb-4">
              <Clock size={24} />
              <h2 className="text-[18px] font-bold">{t("home.contact.operationalTimes")}</h2>
            </div>
            <div className="space-y-3 text-[14px] font-normal">
              {data.operational.map((item, idx) => (
                <p key={idx} className="flex justify-between gap-6">
                  <span>{t(`home.days.${getDayKey(item.day)}`)}:</span>
                  <span className="text-right">{item.time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= MD TO 1440PX (ADAPTIVE FLEXIBLE GRID) ================= */}
      {/* This section handles the "middle" range where things were hiding/overflowing */}
      <div className={`${classname} hidden md:block [@media(min-width:1440px)]:hidden w-full px-4 mb-14`}>
        <div className="bg-[#FAFAFA] shadow-lg rounded-[12px] overflow-hidden grid grid-cols-3 min-h-[500px]">
          {/* Delivery */}
          <div className="p-5 lg:p-8 font-poppins border-r border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <MapPin size={24} />
              <h2 className="text-[18px] lg:text-[22px] font-bold">Delivery</h2>
            </div>
            <div className="space-y-2 text-[13px] lg:text-[15px]">
              {data.delivery.hours.map((item, idx) => (
                <p key={idx}><span>{t(`home.days.${getDayKey(item.day)}`)}:</span> {item.time}</p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="p-5 lg:p-8 font-poppins border-r border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <ClipboardList size={24} />
              <h2 className="text-[18px] lg:text-[22px] font-bold">Contact</h2>
            </div>
            <p className="text-gray-700 text-[13px] lg:text-[14px] mb-4">{t("home.contact.disclaimer")}</p>
            <div className="space-y-2 text-[13px] lg:text-[15px]">
              <p className="font-bold">{t("home.contact.phone")}: <span className="font-normal">{data.contact.phone}</span></p>
              <p className="font-bold">Web: <a href={data.contact.website} className="font-normal underline break-all">{data.contact.website}</a></p>
            </div>
          </div>

          {/* Operational */}
          <div className="bg-[#1F2937] text-white p-5 lg:p-8 font-poppins">
            <div className="flex items-center gap-3 mb-6">
              <Clock size={24} />
              <h2 className="text-[18px] lg:text-[22px] font-bold">Operational</h2>
            </div>
            <div className="space-y-2 text-[13px] lg:text-[14px]">
              {data.operational.map((item, idx) => (
                <p key={idx} className="flex justify-between border-b border-white/10 pb-1 last:border-none">
                  <span>{t(`home.days.${getDayKey(item.day)}`)}</span>
                  <span className="text-right">{item.time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= ABOVE 1440PX (YOUR EXACT ORIGINAL DESIGN) ================= */}
      <div className={`${classname} hidden [@media(min-width:1440px)]:block w-full overflow-hidden`}>
        <div
          className="bg-[#FAFAFA] rounded-[12px] shadow-[5px_5px_14px_0px_rgba(0,0,0,0.25)] overflow-hidden text-black mx-auto grid"
          style={{
            width: "1528px",
            height: "659px",
            gridTemplateColumns: "1fr 427px 496px",
          }}
        >
          {/* Section 1: Delivery Information */}
          <div className="pl-[56px] pt-[67px] font-poppins">
            <div className="flex items-center gap-6 mb-10">
              <MapPin size={35} />
              <h2 className="text-[32px] font-bold leading-[48px]">{t("home.contact.deliveryInfo")}</h2>
            </div>
            <div className="space-y-5 text-[18px]">
              {data.delivery.hours.map((item, idx) => (
                <p key={idx}><span className="font-bold">{t(`home.days.${getDayKey(item.day)}`)}:</span> {item.time}</p>
              ))}
              <p className="pt-1 font-bold">{t("home.contact.estimatedTime", { time: data.delivery.estimatedTime })}</p>
            </div>
          </div>

          {/* Section 2: Contact Information */}
          <div className="pt-[67px] pr-[50px] font-poppins">
            <div className="flex items-center gap-6 mb-10">
              <ClipboardList size={35} className="flex-shrink-0" />
              <h2 className="text-[32px] font-bold leading-[48px] whitespace-nowrap">{t("home.contact.contactInfo")}</h2>
            </div>
            <div className="text-[18px] font-normal leading-[46px]">
              <p className="text-gray-700 max-w-[360px] mb-2">{t("home.contact.disclaimer")}</p>
              <div>
                <p className="font-bold text-[20px] leading-[46px]">{t("home.contact.phoneNumber")}</p>
                <p className="text-[#1F2937] text-[20px] leading-[46px]">{data.contact.phone}</p>
                <p className="font-bold text-[20px] leading-[46px] mt-4">{t("home.contact.website")}</p>
                <a href={data.contact.website} target="_blank" rel="noreferrer" className="text-[#1F2937] underline break-all block text-[18px] leading-[46px]">
                  {data.contact.website}
                </a>
              </div>
            </div>
          </div>

          {/* Section 3: Operational Times */}
          <div className="bg-[#1F2937] text-white p-[60px]">
            <div className="flex gap-4 mb-10">
              <Clock size={45} className="text-white" />
              <h2 className="text-[32px] font-poppins font-bold">{t("home.contact.operationalTimes")}</h2>
            </div>
            <div className="space-y-1 text-[18px] leading-[46px]">
              {data.operational.map((item, idx) => (
                <p key={idx} className="flex pb-1 gap-2 font-poppins ">
                  <span className="font-bold">{t(`home.days.${getDayKey(item.day)}`)}:</span>
                  <span className="font-normal">{item.time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
