"use client";

import { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const products = [
  { imageUrl: "/rental/4.jpg", productName: "BANKING", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/1.jpg", productName: "AEPS", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/2.jpg", productName: "DMT", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/3.jpg", productName: "CMS", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/5.jpg", productName: "MICRO ATM", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/10.jpg", productName: "UTILITY BILLS", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/9.jpg", productName: "ELECTRICITY", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/6.jpg", productName: "FAST TAG", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/7.jpg", productName: "RECHARGE", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/8.jpg", productName: "LPG", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
  { imageUrl: "/rental/beema.jpg", productName: "INSURANCE", href: "https://beemaaa.com/" },
  { imageUrl: "/rental/11.jpg", productName: "LIC", href: "https://beemaaa.com/home" },
  { imageUrl: "/rental/12.jpg", productName: "HEALTH", href: "https://beemaaa.com/home/health-Insurance" },
  { imageUrl: "/rental/13.jpg", productName: "MOTOR INSURANCE", href: "https://beemaaa.com/home/Car_Insurance" },
  { imageUrl: "/rental/14.jpg", productName: "TERM INSURANCE", href: "https://beemaaa.com/home/term-life" },
  { imageUrl: "/rental/investesy1.jpg", productName: "INVESTMENT", href: "https://investesy.in/" },
  { imageUrl: "/rental/24.jpg", productName: "DEMAT", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
  { imageUrl: "/rental/14.jpg", productName: "FD", href: "https://www.shriramfinance.in/fixed-deposit?PartnerCode=DEBMUM132&SubPartnerCode=" },
  { imageUrl: "/rental/19.jpg", productName: "MUTUAL FUND", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
  { imageUrl: "/rental/20.jpg", productName: "BOND", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
  { imageUrl: "/rental/u2.jpg", productName: "LOAN", href: "https://udhary.com/" },
  { imageUrl: "/rental/29.jpg", productName: "PERSONAL LOAN", href: "https://udhary.com/personal-loan/" },
  { imageUrl: "/rental/21.jpg", productName: "BUSINESS LOAN", href: "https://udhary.com/busines-loan/" },
  { imageUrl: "/rental/22.jpg", productName: "CAR LOAN", href: "https://udhary.com/vehicle-loan/" },
  { imageUrl: "/rental/24.jpg", productName: "HOME LOAN", href: "https://udhary.com/home-loan/" },
  { imageUrl: "/rental/13.jpg", productName: "TRAVEL", href: "https://www.spectrumtravel.in/" },
  { imageUrl: "/rental/27.jpg", productName: "FLIGHT BOOKING", href: "https://www.spectrumtravel.in/flight-booking" },
  { imageUrl: "/rental/23.jpg", productName: "BUS BOOKING", href: "https://www.spectrumtravel.in/bus-booking" },
  { imageUrl: "/rental/28.jpg", productName: "RENTAL CARS", href: "https://www.spectrumtravel.in/car-booking" },
  { imageUrl: "/rental/26.jpg", productName: "HOTEL BOOKING", href: "https://www.spectrumtravel.in/hotel-booking" },
];

const Slider = () => {
  const [activateNavigation, setActivateNavigation] = useState(false);

  return (
    <div
      onMouseEnter={() => setActivateNavigation(true)}
      onMouseLeave={() => setActivateNavigation(false)}
      className="w-full   mx-auto bg-green-200 p-6 relative"
    >
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        loop={true}
        autoplay={{ delay: 3000 }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        breakpoints={{
          0: { slidesPerView: 2 },
          480: { slidesPerView: 3 },
          640: { slidesPerView: 4 },
          768: { slidesPerView: 5 },
          1024: { slidesPerView: 6 },
          1280: { slidesPerView: 7 },
        }}
      >
        {products.map((product, i) => (
          <SwiperSlide key={i}>
            <Link href={product.href}>
              <div className="flex flex-col items-center justify-center rounded-lg p-4 h-[170px] w-full bg-white text-black hover:shadow-md hover:scale-105 transition cursor-pointer">
                <img
                  src={product.imageUrl}
                  alt={product.productName}
                  className="w-[90px] h-[90px] object-cover rounded-full mb-2"
                />
                <p className="text-center text-sm font-bold">
                  {product.productName}
                </p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <button
        className={`bg-transparent custom-prev absolute left-0 top-1/2 -translate-y-1/2 ${
          activateNavigation ? "visible" : "hidden"
        } z-10`}
      >
        <ChevronLeft width={40} height={40} />
      </button>
      <button
        className={`bg-transparent custom-next absolute right-0 top-1/2 -translate-y-1/2 ${
          activateNavigation ? "visible" : "hidden"
        } z-10`}
      >
        <ChevronRight width={40} height={40} />
      </button>
    </div>
  );
};

export default Slider;
