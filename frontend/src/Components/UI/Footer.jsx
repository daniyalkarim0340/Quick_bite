import React, { useState } from "react";
import Button from "../UI/Button";
import Input from "./Input";
import { Mail } from "lucide-react";
import logo from "../../assets/homeassets/homehero/LOGO_1.png";
import Fb from "../../assets/homeassets/footer/fb.png";
import Insta from "../../assets/homeassets/footer/insta.png";
import Tik from "../../assets/homeassets/footer/tictok.png";
import Snap from "../../assets/homeassets/footer/snap.png";
import image9 from "../../assets/homeassets/odercards/Screenshot from 2026-01-27 13-49-04.png";
import image2 from "../../assets/homeassets/odercards/Vector (6).png";
import { useremail } from "../../api/useremail";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email.trim()) {
      toast.error(t("footer.errorEmail"));
      return;
    }
    try {
      await useremail.subscribe({ email });
      toast.success(t("footer.successSubscribe"));
      setEmail("");
    } catch (error) {
      console.error("Subscription failed:", error);
      toast.error(t("footer.errorSubscribe"));
    }
  };

  return (
    <footer className="bg-gray-200">
      {/* - Grid: 1 column on mobile, 4 on desktop.
          - Items-start: Prevents stretched sections.
          - Max-width: Keeps it contained on big screens.
      */}
      <div className="max-w-[1528px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 xl:gap-8">
        {/* Section 1: Logo & Apps */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <img 
  src={logo} 
  alt="Logo" 
  className="w-[140px] md:w-[150px] mb-6 mix-blend-multiply" 
/>
          <div className="flex flex-col sm:flex-row xl:flex-col 2xl:flex-row gap-2 mb-6">
            <Button
              img={image2}
              btnclass="w-[180px] h-[55px] bg-black rounded-lg flex items-center justify-center"
              imgclass="w-[130px] h-auto"
            />
            <Button
              img={image9}
              btnclass="w-[180px] h-[55px] bg-black rounded-lg flex items-center justify-center"
              imgclass="w-[130px] h-auto"
            />
          </div>
          <p className="text-[14px] font-poppins text-black max-w-[300px]">
            {t("footer.companyInfo")}
          </p>
        </div>

        {/* Section 2: Newsletter & Socials */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="font-bold text-[18px] mb-6 font-poppins text-[#1F2937]">
            {t("footer.exclusiveDeals")}
          </h3>
          <div className="w-full max-w-[400px] mb-4">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder={t("footer.emailPlaceholder")}
              inputClassName="!bg-gray-100 !rounded-full !py-4 !pl-12 !pr-28 sm:!pr-32 !border-transparent focus:!bg-white"
              icon={Mail}
              endAdornment={
                <Button
                  onClick={handleSubscribe}
                  className="h-10 px-4 sm:px-6 bg-[#E63946] text-white rounded-full font-bold text-xs transition-hover hover:bg-[#E63946]"
                >
                  {t("footer.subscribe")}
                </Button>
              }
            />
          </div>
          <p className="text-[12px] text-black mb-6">
            {t("footer.spamPolicy")}{" "}
            <span className="underline cursor-pointer">{t("footer.emailPolicy")}</span>
          </p>
          <div className="flex gap-4">
            <img src={Fb} alt="FB" className="w-8 h-8 cursor-pointer" />
            <img src={Insta} alt="Insta" className="w-8 h-8 cursor-pointer" />
            <img src={Tik} alt="TikTok" className="w-8 h-8 cursor-pointer" />
            <img src={Snap} alt="Snap" className="w-8 h-8 cursor-pointer" />
          </div>
        </div>

        {/* Section 3: Legal Pages */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="font-bold text-[18px] mb-6 font-poppins text-[#1F2937]">
            {t("footer.legalPages")}
          </h3>
          <ul className="space-y-4 text-[15px] font-poppins text-black">
            <li className="underline cursor-pointer">{t("footer.terms")}</li>
            <li className="underline cursor-pointer">{t("footer.privacy")}</li>
            <li className="underline cursor-pointer">{t("footer.cookies")}</li>
            <li className="underline cursor-pointer">
              {t("footer.slavery")}
            </li>
          </ul>
        </div>

        {/* Section 4: Important Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="font-bold text-[18px] mb-6 font-poppins text-[#1F2937]">
            {t("footer.importantLinks")}
          </h3>
          <ul className="space-y-4 text-[15px] font-poppins text-black">
            <li className="underline cursor-pointer">{t("footer.getHelp")}</li>
            <li className="underline cursor-pointer">{t("footer.addRestaurant")}</li>
            <li className="underline cursor-pointer">{t("footer.signUpDeliver")}</li>
            <li className="underline cursor-pointer">
              {t("footer.businessAccount")}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#1F2937] py-8 px-4">
        <div className="max-w-[1528px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white text-[13px] font-poppins">
          <p>{t("footer.rights")}</p>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-10">
            <a href="#" className="hover:underline">
              {t("footer.privacyPolicy")}
            </a>
            <a href="#" className="hover:underline">
              {t("footer.termsShort")}
            </a>
            <a href="#" className="hover:underline">
              {t("footer.pricing")}
            </a>
            <a href="#" className="hover:underline text-center">
              {t("footer.doNotSell")}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

