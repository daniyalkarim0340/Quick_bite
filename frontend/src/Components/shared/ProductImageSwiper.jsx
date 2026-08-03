import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/**
 * Right-panel image carousel used on detail pages.
 *
 * @param {object}   props
 * @param {string[]} props.images   – array of image URLs
 * @param {string}   props.altBase  – base alt text (e.g. product name)
 * @param {string}   [props.id]     – used to key slides uniquely
 */
const ProductImageSwiper = ({ images = [], altBase = "Product", id = "item" }) => {
    if (images.length === 0) return null;

    return (
        <div className="w-full md:w-96 shrink-0 bg-stone-100 h-64 md:h-auto md:min-h-[520px]">
            <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true, dynamicBullets: true }}
                loop={images.length > 1}
                className="h-full [&_.swiper-wrapper]:h-full [&_.swiper-slide]:h-full"
            >
                {images.map((src, index) => (
                    <SwiperSlide key={`${id}-${index}`} className="h-full">
                        <img
                            src={src}
                            alt={`${altBase} ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ProductImageSwiper;