import React, { useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useTranslation } from "react-i18next";

import Button from "./Button";
import Topbar from "./homeui/headersection/Topbar";
import MyBasket from "./CartUI/Mybasket";
import LanguageSwitcher from "./LanguageSwitcher";

import LOGO_1 from "../../assets/homeassets/homehero/LOGO_1.png";
import btnimage from "../../assets/homeassets/header/male.png";

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Header = () => {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const [isBasketOpen, setIsBasketOpen] = useState(false);

  const location = useLocation();
  const pathname = location.pathname;

  const { user, isAuthenticated } = useAuth();
  const { items } = useCart();

  // Basket count
  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.qty, 0),
    [items]
  );

  // Login/Profile button label
  const loginLabel = useMemo(() => {
    // If user is not logged in
    if (!isAuthenticated) return t("nav.login");

    // If user has a name
    const name = user?.name?.trim();
    if (name) return name;

    // If no name, use email first part
    const email = user?.email?.trim();
    return email ? email.split("@")[0] : "Account";
  }, [isAuthenticated, user, t]);

  // Active route helper
  const isNavActive = (to) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  // Desktop nav classes
  const desktopNavClass = ({ isActive }) =>
    [
      "transition p-4 rounded-full hover:bg-[#E63946] hover:text-white",
      isActive ? "bg-[#E63946] text-white font-semibold" : "",
    ].join(" ");

  // Mobile nav classes
  const mobileNavClass = ({ isActive }) =>
    [
      "p-4 rounded-xl hover:bg-[#E63946] hover:text-white transition-colors",
      isActive ? "bg-[#E63946] text-white font-semibold" : "",
    ].join(" ");

  return (
    <>
      <Topbar />

      <header className="w-full">
        <div className="max-w-382 mx-auto mt-5 lg:mt-9.5 px-4 lg:px-0">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <img
                src={LOGO_1}
                alt="logo"
                className="h-19 lg:h-25 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-between w-full max-w-206 font-poppins text-[16px] xl:text-[18px] font-medium mx-4">
              <NavLink to="/" className={desktopNavClass} end>
                {t("nav.home")}
              </NavLink>

              <NavLink
                to="/browsemenu"
                className={desktopNavClass}
              >
                {t("nav.browseMenu")}
              </NavLink>

              <NavLink
                to="/special-offer"
                className={desktopNavClass}
              >
                {t("nav.specialOffer")}
              </NavLink>

              <NavLink
                to="/restaurant"
                className={desktopNavClass}
              >
                {t("nav.restaurant")}
              </NavLink>

              <NavLink
                to="/track-order"
                className={desktopNavClass}
              >
                {t("nav.trackOrders")}
              </NavLink>
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-2">
              {/* Mobile Basket */}
              <Button
                className="relative lg:hidden inline-flex items-center justify-center p-2 rounded-md bg-[#2A9D8F] text-white focus:outline-none"
                onClick={() => setIsBasketOpen(true)}
                ariaLabel="Open basket"
              >
                <ShoppingCart size={20} />

                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-white text-[#2A9D8F] text-[11px] font-semibold flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>

              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Desktop Login/Profile */}
              <div className="hidden lg:flex">
                <Link to={isAuthenticated ? "/profile" : "/login"}>
                  <Button
                    text={loginLabel}
                    img={
                      user?.profileImage?.public_url || btnimage
                    }
                    btnclass="flex cursor-pointer items-center bg-[#1F2937] text-white rounded-full h-[61px] w-[220px] justify-center transition-all hover:opacity-90"
                    imgclass="w-[30px] h-[30px] mr-2 rounded-full object-cover"
                    textclass="font-poppins text-[16px] font-medium"
                  />
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <Button
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-md text-[#1F2937] focus:outline-none"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                ariaLabel="Toggle menu"
              >
                <svg
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {open ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {open && (
            <div className="lg:hidden pb-6 animate-in fade-in slide-in-from-top-4 duration-300">
              <nav className="flex flex-col space-y-1 font-poppins text-[16px] font-medium bg-white shadow-xl rounded-2xl p-4">
                <NavLink
                  to="/"
                  className={(args) =>
                    mobileNavClass({
                      ...args,
                      isActive:
                        args.isActive || isNavActive("/"),
                    })
                  }
                  onClick={() => setOpen(false)}
                  end
                >
                  {t("nav.home")}
                </NavLink>

                <NavLink
                  to="/browsemenu"
                  className={(args) =>
                    mobileNavClass({
                      ...args,
                      isActive:
                        args.isActive ||
                        isNavActive("/browsemenu"),
                    })
                  }
                  onClick={() => setOpen(false)}
                >
                  {t("nav.browseMenu")}
                </NavLink>

                <NavLink
                  to="/special-offer"
                  className={(args) =>
                    mobileNavClass({
                      ...args,
                      isActive:
                        args.isActive ||
                        isNavActive("/special-offer"),
                    })
                  }
                  onClick={() => setOpen(false)}
                >
                  {t("nav.specialOffer")}
                </NavLink>

                <NavLink
                  to="/restaurant"
                  className={(args) =>
                    mobileNavClass({
                      ...args,
                      isActive:
                        args.isActive ||
                        isNavActive("/restaurant"),
                    })
                  }
                  onClick={() => setOpen(false)}
                >
                  {t("nav.restaurant")}
                </NavLink>

                <NavLink
                  to="/track-order"
                  className={(args) =>
                    mobileNavClass({
                      ...args,
                      isActive:
                        args.isActive ||
                        isNavActive("/track-order"),
                    })
                  }
                  onClick={() => setOpen(false)}
                >
                  {t("nav.trackOrders")}
                </NavLink>

                {/* Mobile Login/Profile */}
                <div className="pt-4 px-2">
                  <Link
                    to={isAuthenticated ? "/profile" : "/login"}
                    onClick={() => setOpen(false)}
                  >
                    <Button
                      text={loginLabel}
                      img={
                        user?.profileImage?.public_url ||
                        btnimage
                      }
                      btnclass="flex items-center justify-center bg-[#1F2937] text-white rounded-full p-4 w-full h-[55px]"
                      imgclass="w-[24px] h-[24px] mr-2 rounded-full object-cover"
                      textclass="font-poppins text-[16px] font-medium"
                    />
                  </Link>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Basket Drawer */}
      {isBasketOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden overflow-y-auto"
          onClick={() => setIsBasketOpen(false)}
        >
          <div
            className="absolute right-0 top-0 min-h-full w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <MyBasket
              forceVisible
              className="h-full"
              onRequestClose={() =>
                setIsBasketOpen(false)
              }
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
