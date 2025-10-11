import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
// ✅ Replace this with your actual app links
const appButtons = [
  {
    label: "Google Play",
    icon: "/downloadApp/play.PNG",
    alt: "Play Store",
    delay: "",
    link: "https://play.google.com/store/apps/details?id=com.partner.sahipe", // Add your actual app ID
  },
  {
    label: "App Store",
    icon: "/downloadApp/app.PNG",
    alt: "App Store",
    delay: "delay-500",
    link: "#", // Replace with your app's ID
  },
];

const sliderImages = [
  "/downloadApp/1.jpg",
  "/downloadApp/2.jpg",
  "/downloadApp/3.jpg",
  "/downloadApp/4.jpg",
  "/downloadApp/5.jpg",
];

const DownloadOurApp = () => {
  return (
    <div className="w-full mx-auto rounded-3xl bg-yellow-100">
      <div className="bg-white backdrop-blur-md rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Text content */}
        <div className="flex flex-col gap-4 md:gap-6 w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800">
            Download Our App
          </h2>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            Handle all your banking and payments in one app. From AEPS,
            micro-ATM, and bill payments to recharges and money transfers –
            everything is just a tap away. Fast, secure, and always at your
            fingertips.
          </p>

          {/* Download buttons */}
          <div className="flex flex-col gap-4 mt-4 w-full">
            {appButtons.map((btn, i) => (
              <div
                key={i}
                className={`relative bg-blue-500 p-[3px] rounded-xl hover:scale-105 transition-transform duration-300 ease-out animate-pulse-slow ${btn.delay}`}
              >
                <a
                  href={btn.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <button className="flex items-center gap-4 justify-center bg-white backdrop-blur-sm px-4 py-2 rounded-lg text-gray-800 font-semibold w-full">
                    <img
                      src={btn.icon}
                      alt={btn.alt}
                      className="w-14 h-14 sm:w-16 sm:h-16"
                    />
                    {btn.label}
                  </button>
                </a>
              </div>
            ))}
          </div>

          {/* Mobile slider */}
          <div className="flex md:hidden mt-6 w-full">
            <Swiper
              slidesPerView={1}
              loop
              spaceBetween={20}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              modules={[Autoplay]}
              className="rounded-2xl overflow-hidden shadow-lg w-full"
            >
              {sliderImages.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={src}
                      alt={`App screenshot ${i + 1}`}
                      className="w-full h-[300px] sm:h-[400px] object-cover transition-transform duration-500 ease-out hover:scale-105"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Desktop slider */}
        <div className="hidden md:flex items-center justify-center w-full md:w-1/2 max-w-[500px]">
          <Swiper
            slidesPerView={1}
            loop
            spaceBetween={20}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            modules={[Autoplay]}
            className="rounded-2xl overflow-hidden shadow-lg w-full"
          >
            {sliderImages.map((src, i) => (
              <SwiperSlide key={i}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={src}
                    alt={`App screenshot ${i + 1}`}
                    className="w-full h-[500px] object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default DownloadOurApp;
