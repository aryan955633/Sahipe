"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

const products = [
  { imageUrl: "/rental/1.jpg", productName: "Savings Account" },
  { imageUrl: "/rental/2.jpg", productName: "Credit Card" },
  { imageUrl: "/rental/3.jpg", productName: "Insurance" },
  { imageUrl: "/rental/4.jpg", productName: "Loan" },
  { imageUrl: "/rental/5.jpg", productName: "Deposit" },
  { imageUrl: "/rental/6.jpg", productName: "Fixed Deposit" },
  { imageUrl: "/rental/7.jpg", productName: "Mutual Funds" },
  { imageUrl: "/rental/8.jpg", productName: "Term Deposits" },
  { imageUrl: "/rental/9.jpg", productName: "Gold" },
  { imageUrl: "/rental/10.jpg", productName: "Mutual Funds" },
  { imageUrl: "/rental/11.jpg", productName: "Mutual Funds" },
  { imageUrl: "/rental/12.jpg", productName: "Mutual Funds" },
];
const ServicesBanner = () => {
  return (
    <div className="w-full  mx-auto bg-white rounded-2xl relative flex justify-center items-center">
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000 }}
      >
        {products.map((imageUrl, i) => (
          <SwiperSlide key={i}>
            <img
              src={imageUrl}
              alt="service_banner"
              className="w-full h-[250px] object-cover "
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🔥 Custom Buttons */}
      <button className="bg-transparent custom-prev absolute left-0 top-1/2 -translate-y-1/2      z-10">
        <ChevronLeft width={50} height={50} />
      </button>
      <button className="custom-next absolute right-0 top-1/2 -translate-y-1/2  z-10">
        <ChevronRight width={50} height={50} />
      </button>
    </div>
  );
};

export default ServicesBanner;
