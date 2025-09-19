import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Banner = () => {
  return (
    <div className="w-full max-w-4xl mx-auto py-10">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        className="rounded-2xl shadow-lg"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <img
            src="https://i.postimg.cc/W4B66GXz/1688710312431.jpg"
            alt="Slide 1"
            className="w-full h-96  object-fill rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://i.postimg.cc/28kdw8FQ/illustration-digital-marketing.jpg"
            alt="Slide 2"
            className="w-full h-96  object-fill rounded-2xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://i.postimg.cc/rm2ZF26f/images-1.jpg"
            alt="Slide 3"
            className="w-full h-96  object-fill rounded-2xl"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
