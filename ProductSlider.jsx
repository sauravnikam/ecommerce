import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";

import ProductCard from "./ProductCard";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";
export default function ProductSlider({ products }) {
  return (
    <Swiper
      modules={[Navigation]}
      navigation
      spaceBetween={20}
      slidesPerView={1.2}
      breakpoints={{
        640: {
          slidesPerView: 2,
        },

        900: {
          slidesPerView: 3,
        },

        1150: {
          slidesPerView: 4,
        },
      }}
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <ProductCard product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
