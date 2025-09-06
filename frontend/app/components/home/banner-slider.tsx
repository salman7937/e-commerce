"use client";

import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import './style.css';
import Image from 'next/image';
import image from "@/app/images/Frame 560.jpg";

function BannerSlider() {
  return (
    <div className="w-full max-w-[360px] sm:max-w-full md:max-w-screen-xl mx-auto px-4 md:px-8 ">
      <Swiper
        spaceBetween={10}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <Image
            src={image}
            alt="Banner 1"
            className="w-full h-auto object-cover rounded-md"
            priority
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src={image}
            alt="Banner 2"
            className="w-full h-auto object-cover rounded-md"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default BannerSlider;
