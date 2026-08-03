import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ReviewCard from "./Reviewcard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import reviewapi from "../../../../api/reviewapi";
import Button from "../../Button";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";

const Review = () => {
  const { t } = useTranslation();
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const getReviews = async () => {
      try {
        const response = await reviewapi.getallreview();

        const data =
          response.data?.reviews ||
          response.data?.data ||
          response.data ||
          [];
          console.log("Reviews data:", data);

        setReviews(Array.isArray(data) ? data : []);
      } catch (error) {
        console.log("Error fetching reviews", error);
      }
    };

    getReviews();
  }, []);

  return (
    <section className="w-full mt-10 lg:mt-[130px] mb-10 lg:mb-[124px] bg-[#E5E7EB] py-10 lg:py-20 overflow-hidden">
      
      {/* ================= MOBILE & TABLET VIEW ================= */}
      <div className="block lg:hidden max-w-full mx-auto px-4 text-center">
        <h2 className="font-poppins font-bold text-[32px] md:text-[40px] mb-8 text-black">
          {t("home.restaurant.customerReviews")}
        </h2>

        <div className="flex justify-center mb-10">
          <div className="bg-white px-8 py-6 rounded-2xl text-center shadow-lg w-[180px]">
            <h3 className="text-[48px] font-bold leading-none mb-2">3.4</h3>
            <div className="text-orange-400 text-xl mb-1">★★★★☆</div>
            <p className="text-gray-400 text-[14px] underline">1,360 {t("home.restaurant.hero.reviews")}</p>
          </div>
        </div>

        <div className="relative px-2">
          <Swiper
            onSwiper={setSwiperInstance}
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            speed={600}
            grabCursor={true}
            resistanceRatio={0.5}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
          >
            {/* ✅ REAL DATA */}
            {reviews.map((review) => (
              <SwiperSlide key={review._id} className="py-4">
                <ReviewCard review={review} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-6 mt-10">
            <Button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              className="w-[65px] h-[65px] rounded-full bg-[#E63946] flex items-center justify-center text-white text-3xl shadow-lg active:scale-95 transition-all duration-200"
              ariaLabel="Previous reviews"
            >
              {"<"}
            </Button>
            <Button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              className="w-[65px] h-[65px] rounded-full bg-[#E63946] flex items-center justify-center text-white text-3xl shadow-lg active:scale-95 transition-all duration-200"
              ariaLabel="Next reviews"
            >
              {">"}
            </Button>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden lg:block max-w-[1726px] mx-auto px-6">
        <div className="flex max-w-[1528px] mx-auto justify-between items-center mb-14">
          <h2 className="font-poppins font-bold text-[44px] leading-[44px] text-black">
            {t("home.restaurant.customerReviews")}
          </h2>

          <div className="flex gap-4">
            <Button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              className="w-[75px] h-[75px] rounded-full bg-orange-500 flex items-center justify-center text-2xl text-white transition-all hover:bg-orange-600 active:scale-90"
              ariaLabel="Previous reviews"
            >
              {"<"}
            </Button>
            <Button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              className="w-[75px] h-[75px] rounded-full bg-orange-500 flex items-center justify-center text-2xl text-white transition-all hover:bg-orange-600 active:scale-90"
              ariaLabel="Next reviews"
            >
              {">"}
            </Button>
          </div>
        </div>

        <div className="max-w-[1528px] mx-auto mb-16">
          <Swiper
            onSwiper={setSwiperInstance}
            spaceBetween={30}
            slidesPerView={3}
            loop={true}
            speed={800}
          >
            {/* ✅ REAL DATA */}
            {reviews.map((review) => (
              <SwiperSlide key={review._id}>
                <div className="flex justify-center">
                  <ReviewCard review={review} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="w-full flex justify-center">
          <div className="bg-white px-10 py-6 rounded-xl text-center shadow-md w-[153px]">
            <h3 className="text-[48px] font-bold">3.4</h3>
            <div className="text-orange-400 text-lg">★★★★☆</div>
            <p className="text-gray-400 text-sm underline">1,360 {t("home.restaurant.hero.reviews")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Review;
