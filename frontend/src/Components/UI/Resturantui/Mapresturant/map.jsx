import React from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, TileLayer, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Assets
import mapicon from "../../../../assets/Resturantassets/map/Previous Location (1).png";

// Handles click events on the Leaflet map and opens Google Maps at the given position
const ClickHandler = ({ onMapClick }) => {
  useMapEvents({
    click: onMapClick,
  });
  return null;
};

const Mapresturant = () => {
  const { t } = useTranslation();
  const MAP_DATA = {
    restaurantName: "Karakoram Eats",
    locationName: "Ghazi Street, Gilgit, Pakistan",
    address: "Ghazi Street Near FCNA, Gilgit, Pakistan",
    phone: "+92 317 946 851 9",
    website: "http://karakorameats.pk/",
    position: [35.9098, 74.3520], // Real Coordinates
  };

  const handleMapClick = () => {
    const [lat, lng] = MAP_DATA.position;
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex justify-center items-center w-full mt-10 lg:mt-[98px] mb-10 lg:mb-[130px]">
      
      {/* ================= MAIN CONTAINER ================= */}
      <div className="relative w-full md:w-[95%] lg:w-[1528px] h-[500px] md:h-[600px] lg:h-[659px] lg:rounded-[12px] overflow-hidden shadow-2xl bg-gray-200">
        
        {/* 1. THE REAL MAP LAYER */}
        <div className="absolute inset-0 z-0 cursor-pointer">
          <MapContainer 
            center={MAP_DATA.position} 
            zoom={15} 
            scrollWheelZoom={false}
            zoomControl={false}
            dragging={true}
            doubleClickZoom={false}
            touchZoom={false}
            keyboard={false}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <ClickHandler onMapClick={handleMapClick} />
          </MapContainer>
        </div>

        {/* 2. OVERLAY (Prevents accidental dragging while interacting with UI) */}
        <div className="absolute inset-0 bg-black/5 pointer-events-none z-10" />

        {/* 3. INFO CARD (Fixed UI) */}
        <div className="absolute 
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
          lg:top-[60px] lg:left-[129px] lg:translate-x-0 lg:translate-y-0
          w-[90%] md:w-[420px] lg:w-[466px] 
          h-auto lg:h-[539px] 
          bg-[#1F2937F7] rounded-[12px] p-8 lg:p-[43px] 
          text-white flex flex-col justify-center z-20 shadow-2xl pointer-events-auto"
        >
          <div className="mb-6 lg:mb-8">
            <h2 className="text-[26px] md:text-[28px] lg:text-[32px] font-bold leading-tight">
              {MAP_DATA.restaurantName}
            </h2>
            <p className="text-[18px] md:text-[20px] lg:text-[22px] font-semibold text-[#E63946] mt-1">
              {MAP_DATA.locationName}
            </p>
          </div>

          <div className="text-[14px] md:text-[16px] lg:text-[18px] space-y-4 lg:space-y-6">
            <p className="leading-relaxed text-gray-200">{MAP_DATA.address}</p>
            <div>
              <p className="font-bold">{t("home.contact.phoneNumber")}</p>
              <p className="text-[#E63946] text-[18px] lg:text-[20px]">{MAP_DATA.phone}</p>
            </div>
            <div>
              <p className="font-bold">{t("home.contact.website")}</p>
              <a href={MAP_DATA.website} target="_blank" rel="noreferrer" className="text-[#E63946] underline break-all">
                {MAP_DATA.website}
              </a>
            </div>
          </div>
        </div>

        {/* 4. STATIC UI TOOLTIP & MARKER (STAYS IN PIXEL POSITION) */}
        <div
          className="hidden lg:block absolute top-[200px] left-[1176px] z-20 cursor-pointer"
          onClick={handleMapClick}
        >
          <div className="w-[231px] h-[73px] bg-white rounded-[12px] shadow-2xl flex flex-col justify-center px-6 relative translate-y-8">
            <p className="text-[16px] font-bold text-black leading-tight">
              {MAP_DATA.restaurantName}
            </p>
            <p className="text-[14px] text-gray-500 font-medium">
              {MAP_DATA.locationName}
            </p>
            <div className="absolute -bottom-2 right-10 w-4 h-4 bg-white rotate-45" />
          </div>

          <div className="absolute top-0 right-[-30px] w-[65px] h-[65px] bg-[#1F2937] rounded-full flex items-center justify-center border-[6px] border-white shadow-xl">
            <img src={mapicon} alt="Map Icon" className=""/>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Mapresturant;
