// "use client";

// import { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Link from "next/link";
// gsap.registerPlugin(ScrollTrigger);

// const serviceSections = [
//   {
//     title: "Banking Services",
//     imgUrl: "/serviceCards/payment.svg",
//     viewMoreLink: "https://play.google.com/store/apps/details?id=com.partner.sahipe",
//     services: [
//       { imageUrl: "/rental/1.jpg", productName: "AEPS", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/2.jpg", productName: "DMT", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/3.jpg", productName: "CMS", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/5.jpg", productName: "Micro ATM", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//     ],
//   },
//   {
//     title: "Utility Bills",
//     imgUrl: "/serviceCards/utility.svg",
//     viewMoreLink: "https://play.google.com/store/apps/details?id=com.partner.sahipe",
//     services: [
//       { imageUrl: "/rental/9.jpg", productName: "ELECTRICITY", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/6.jpg", productName: "FAST TAG", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/7.jpg", productName: "RECHARGE", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//       { imageUrl: "/rental/8.jpg", productName: "LPG", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
//     ],
//   },
//   {
//     title: "Insurance Services",
//     imgUrl: "/serviceCards/insurance.svg",
//     viewMoreLink: "https://beemaaa.com",
//     services: [
//       { imageUrl: "/rental/11.jpg", productName: "LIC", href: "https://beemaaa.com/life-insurance-policy" },
//       { imageUrl: "/rental/12.jpg", productName: "HEALTH", href: "https://beemaaa.com/health-insurance" },
//       { imageUrl: "/rental/13.jpg", productName: "MOTOR INSURENCE", href: "https://beemaaa.com/general-insurance/online-moter-insurance" },
//       { imageUrl: "/rental/14.jpg", productName: "TERM INSURENCE", href: "https://investesy.in/life-insurance/" },
//     ],
//   },
//   {
//     title: "Investment Services",
//     imgUrl: "/serviceCards/investment.svg",
//     viewMoreLink: "https://investesy.in",
//     services: [
//       { imageUrl: "/rental/24.jpg", productName: "DEMAT", href: "https://investesy.in/open-free-demat-account/" },
//       { imageUrl: "/rental/14.jpg", productName: "FD", href: "https://www.shriramfinance.in/fixed-deposit?PartnerCode=DEBMUM132&SubPartnerCode=" },
//       { imageUrl: "/rental/19.jpg", productName: "MUTUAL FUND", href: "https://investesy.in/mutual-funds/" },
//       { imageUrl: "/rental/20.jpg", productName: "BOND", href: "https://investesy.in/bonds/" },
//     ],
//   },
//   {
//     title: "Affordable Loans",
//     imgUrl: "/serviceCards/loan.svg",
//     viewMoreLink: "https://udhary.com",
//     services: [
//       { imageUrl: "/rental/29.jpg", productName: "PERSONAL LOAN", href: "https://udhary.com/personal-loan/" },
//       { imageUrl: "/rental/21.jpg", productName: "BUSINESS LOAN", href: "https://udhary.com/busines-loan/" },
//       { imageUrl: "/rental/22.jpg", productName: "CAR LOAN", href: "https://udhary.com/vehicle-loan/" },
//       { imageUrl: "/rental/24.jpg", productName: "HOME LOAN", href: "https://udhary.com/home-loan/" },
//     ],
//   },
//   {
//     title: "Traveling with ease",
//     imgUrl: "/serviceCards/travel.svg",
//     viewMoreLink: "https://www.spectrumtravel.in",
//     services: [
//       { imageUrl: "/rental/27.jpg", productName: "FLIGHT BOOKING", href: "https://www.spectrumtravel.in/flight-booking" },
//       { imageUrl: "/rental/23.jpg", productName: "BUS BOOKING", href: "https://www.spectrumtravel.in/bus-booking" },
//       { imageUrl: "/rental/28.jpg", productName: "RENTAL CARS", href: "https://www.spectrumtravel.in/car-booking" },
//       { imageUrl: "/rental/26.jpg", productName: "HOTEL BOOKING", href: "https://www.spectrumtravel.in/hotel-booking" },
//     ],
//   },
// ];

// const ScrollAnimationPanel = () => {
//   useEffect(() => {
//     const cards = gsap.utils.toArray(".card");

//     ScrollTrigger.create({
//       trigger: ".heading-panel",
//       start: "top 120px",
//       end: () => `+=${window.innerHeight * (cards.length - 1)}`,
//       pin: true,
//     });

//     cards.forEach((card, i) => {
//       const isLast = i === cards.length - 1;

//       ScrollTrigger.create({
//         trigger: card,
//         start: "center center+=100px",
//         end: isLast
//           ? `+=${window.innerHeight}`
//           : `+=${window.innerHeight + 200}`,
//         scrub: 0.5,
//         pin: true,
//         pinSpacing: false,
//       });

//       if (i > 0) {
//         const prevCard = cards[i - 1];
//         gsap.to(prevCard, {
//           scrollTrigger: {
//             trigger: card,
//             start: "top 60%",
//             end: "top 30%",
//             scrub: 0.5,
//           },
//           scale: 0.9,
//           autoAlpha: 0,
//           ease: "power1.out",
//         });
//       }
//     });
//   }, []);

//   return (
//     <main className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center px-4 py-12">
//       {/* Header */}
//       <div className="heading-panel px-2 sticky">
//         <h2 className="text-2xl md:text-3xl font-bold text-white-800 mb-4">
//           Sahipe – One Platform, Endless Possibilities
//         </h2>
//         <p className="text-base md:text-lg text-white-700 max-w-3xl mx-auto">
//           We’re not just providing banking services — we’re bringing you bills,
//           insurance, investments, loans, travel, and so much more, all in one
//           place.
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="w-full flex flex-col items-center gap-20 md:gap-[300px] lg:gap-[450px] mt-20">
//         {serviceSections.map((section, i) => (
//           <div
//             key={i}
//             className="card bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-2 min-h-[400px] sm:h-[50vh] md:h-[55vh] w-full"
//           >
//             <div className="bg-white rounded-2xl h-full p-4 sm:p-6 flex flex-col">
//               {/* Section Header */}
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 w-full">
//                 <h3 className="text-xl sm:text-2xl font-bold text-gray-800 text-center sm:text-left">
//                   {section.title}
//                 </h3>
//                 <a
//                   href={section.viewMoreLink}
//                   className="mt-2 sm:mt-0 rounded-full inline-block p-1"
//                 >
//                   <button className="px-4 sm:px-5 py-2 rounded-full border-2 border-blue-500 bg-white text-gray-800 font-semibold text-sm sm:text-base shadow-md hover:bg-gray-100 transition">
//                     View more services
//                   </button>
//                 </a>
//               </div>

//               {/* Services Grid */}
//               <div className="flex flex-col md:flex-row flex-1 gap-6 items-center md:items-start justify-between">
//                 <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 p-4 rounded-2xl bg-white/30 backdrop-blur-sm">
//                   {section.services.map((product, index) => (
//                     <div
//                       key={index}
//                       className="relative rounded-2xl p-4 sm:p-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
//                         flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300"
//                     >
//                       <div className="absolute inset-0 bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] rounded-2xl m-1"></div>

//                       {product.href ? (
//                         <a
//                           href={product.href}
//                           className="flex flex-col items-center"
//                         >
//                           <img
//                             src={product.imageUrl}
//                             alt={product.productName}
//                             className="relative z-10 w-12 h-12 sm:w-[60px] sm:h-[60px] object-cover 
//                             rounded-full border-2 border-white shadow-md"
//                           />
//                           <h2 className="relative z-10 font-semibold text-gray-800 text-center text-sm sm:text-base mt-2">
//                             {product.productName}
//                           </h2>
//                         </a>
//                       ) : (
//                         <>
//                           <img
//                             src={product.imageUrl}
//                             alt={product.productName}
//                             className="relative z-10 w-12 h-12 sm:w-[60px] sm:h-[60px] object-cover rounded-full border-2 border-white shadow-md"
//                           />
//                           <h2 className="relative z-10 font-semibold text-gray-800 text-center text-sm sm:text-base mt-2">
//                             {product.productName}
//                           </h2>
//                         </>
//                       )}
//                     </div>
//                   ))}
//                 </div>

//                 {/* Right Side Image */}
//                 <div className="hidden md:flex items-center justify-center">
//                   <img
//                     src={section.imgUrl}
//                     alt={section.title}
//                     className="rounded-2xl w-[200px] sm:w-[260px] h-[200px] sm:h-[260px] object-cover"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// };

// export default ScrollAnimationPanel;
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
gsap.registerPlugin(ScrollTrigger);

const serviceSections = [
  {
    title: "Banking Services",
    imgUrl: "/serviceCards/payment.svg",
    viewMoreLink: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw",
    services: [
      { imageUrl: "/rental/1.jpg", productName: "AEPS", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/2.jpg", productName: "DMT", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/3.jpg", productName: "CMS", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/5.jpg", productName: "Micro ATM", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
    ],
  },
  {
    title: "Utility Bills",
    imgUrl: "/serviceCards/utility.svg",
    viewMoreLink: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw",
    services: [
      { imageUrl: "/rental/9.jpg", productName: "ELECTRICITY", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/6.jpg", productName: "FAST TAG", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/7.jpg", productName: "RECHARGE", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
      { imageUrl: "/rental/8.jpg", productName: "LPG", href: "https://play.google.com/store/apps/details?id=com.partner.sahipe" },
    ],
  },
  {
    title: "Insurance Services",
    imgUrl: "/serviceCards/insurance.svg",
    viewMoreLink: "https://beemaaa.com",
    services: [
      { imageUrl: "/rental/11.jpg", productName: "LIC", href: "https://beemaaa.com/life-insurance-policy" },
      { imageUrl: "/rental/12.jpg", productName: "HEALTH", href: "https://beemaaa.com/health-insurance" },
      { imageUrl: "/rental/13.jpg", productName: "MOTOR INSURENCE", href: "https://beemaaa.com/general-insurance/online-moter-insurance" },
      { imageUrl: "/rental/14.jpg", productName: "TERM INSURENCE", href: "https://investesy.in/life-insurance/" },
    ],
  },
  {
    title: "Investment Services",
    imgUrl: "/serviceCards/investment.svg",
    viewMoreLink: "https://investesy.in",
    services: [
      { imageUrl: "/rental/24.jpg", productName: "DEMAT", href: "https://investesy.in/open-free-demat-account/" },
      { imageUrl: "/rental/14.jpg", productName: "FD", href: "https://www.shriramfinance.in/fixed-deposit?PartnerCode=DEBMUM132&SubPartnerCode=" },
      { imageUrl: "/rental/19.jpg", productName: "MUTUAL FUND", href: "https://investesy.in/mutual-funds/" },
      { imageUrl: "/rental/20.jpg", productName: "BOND", href: "https://investesy.in/bonds/" },
    ],
  },
  {
    title: "Affordable Loans",
    imgUrl: "/serviceCards/loan.svg",
    viewMoreLink: "https://udhary.com",
    services: [
      { imageUrl: "/rental/29.jpg", productName: "PERSONAL LOAN", href: "https://udhary.com/personal-loan/" },
      { imageUrl: "/rental/21.jpg", productName: "BUSINESS LOAN", href: "https://udhary.com/busines-loan/" },
      { imageUrl: "/rental/22.jpg", productName: "CAR LOAN", href: "https://udhary.com/vehicle-loan/" },
      { imageUrl: "/rental/24.jpg", productName: "HOME LOAN", href: "https://udhary.com/home-loan/" },
    ],
  },
  {
    title: "Traveling with ease",
    imgUrl: "/serviceCards/travel.svg",
    viewMoreLink: "https://www.spectrumtravel.in",
    services: [
      { imageUrl: "/rental/27.jpg", productName: "FLIGHT ", href: "https://www.spectrumtravel.in/flight-booking" },
      { imageUrl: "/rental/23.jpg", productName: "BUS", href: "https://www.spectrumtravel.in/bus-booking" },
      { imageUrl: "/rental/28.jpg", productName: "RENTAL CARS", href: "https://www.spectrumtravel.in/car-booking" },
      { imageUrl: "/rental/26.jpg", productName: "HOTEL BOOKING", href: "https://www.spectrumtravel.in/hotel-booking" },
    ],
  },
];

const ScrollAnimationPanel = () => {
  return (
    <main className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center px-4 py-12">
      {/* Header */}
      <div className="heading-panel px-2 sticky">
        <h2 className="text-2xl md:text-3xl font-bold text-white-800 mb-4">
          Sahipe – One Platform, Endless Possibilities
        </h2>
        <p className="text-base md:text-lg text-white-700 max-w-3xl mx-auto">
          We’re not just providing banking services — we’re bringing you bills,
          insurance, investments, loans, travel, and so much more, all in one
          place.
        </p>
      </div>

      {/* Cards */}
      <div className="w-full flex flex-col items-center gap-10 md:gap-[100px] lg:gap-[100px] mt-20">
        {serviceSections.map((section, i) => (
          <div key={i} className="relative w-full">
            {/* Title outside and above the card */}
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 text-center sm:text-left px-4 sm:px-0">
              {section.title}
            </h3>

            {/* Card with uniform height */}
            <div className="card bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-2 h-[400px] sm:h-[50vh] md:h-[55vh] w-full">
              <div className="bg-white rounded-2xl h-full p-4 sm:p-6 flex flex-col">
                {/* View more button */}
                <div className="flex justify-end mb-6 px-17 sm:px-0">
                  <a
                    href={section.viewMoreLink}
                    className="rounded-full inline-block p-1"
                  >
                    <button className="px-4 sm:px-5 py-2 rounded-full border-2 border-blue-500 bg-white text-gray-800 font-semibold text-sm sm:text-base shadow-md hover:bg-gray-100 transition">
                      View more services
                    </button>
                  </a>
                </div>

                {/* Services Grid */}
                <div className="flex flex-col md:flex-row flex-1 gap-6 items-center md:items-start justify-between">
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6 p-4 rounded-2xl bg-white/30 backdrop-blur-sm">
                    {section.services.map((product, index) => (
                      <div
                        key={index}
                        className="relative rounded-2xl p-4 sm:p-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 
                        flex flex-col items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300"
                      >
                        <div className="absolute inset-0 bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] rounded-2xl m-1"></div>

                        {product.href ? (
                          <a
                            href={product.href}
                            className="flex flex-col items-center"
                          >
                            <img
                              src={product.imageUrl}
                              alt={product.productName}
                              className="relative z-10 w-12 h-12 sm:w-[60px] sm:h-[60px] object-cover 
                              rounded-full border-2 border-white shadow-md"
                            />
                            <h2 className="relative z-10 font-semibold text-gray-800 text-center text-sm sm:text-base mt-2">
                              {product.productName}
                            </h2>
                          </a>
                        ) : (
                          <>
                            <img
                              src={product.imageUrl}
                              alt={product.productName}
                              className="relative z-10 w-12 h-12 sm:w-[60px] sm:h-[60px] object-cover rounded-full border-2 border-white shadow-md"
                            />
                            <h2 className="relative z-10 font-semibold text-gray-800 text-center text-sm sm:text-base mt-2">
                              {product.productName}
                            </h2>
                          </>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Right Side Image */}
                  <div className="hidden md:flex items-center justify-center">
                    <img
                      src={section.imgUrl}
                      alt={section.title}
                      className="rounded-2xl w-[200px] sm:w-[260px] h-[200px] sm:h-[260px] object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default ScrollAnimationPanel;
