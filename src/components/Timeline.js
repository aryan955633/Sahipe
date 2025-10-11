"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: "Download App ",
    img: "/timeline/download.webp",
  },
  { id: 2, title: "Register with SahiPe", img: "/timeline/register.webp" },
  { id: 3, title: "Verification", img: "/timeline/verified.webp" },
  { id: 4, title: "Start Earning", img: "/timeline/earning.webp" },
];

const HowToStartTimeline = () => {
  const containerRef = useRef();
  const lineRef = useRef();
  const stepRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    const heading = document.querySelector("#timeline-heading");

    // Sticky heading
    ScrollTrigger.create({
      trigger: container,
      start: "top-=100px 200",
      end: "+=200%",
      pin: heading,
      pinSpacing: false,
      anticipatePin: 1,
    });

    // pin container
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "center center",
        end: "+=200%",
        scrub: true,
        pin: true,
      },
    });

    // Animate line
    scrollTimeline.to(line, {
      width: "100%",
      ease: "none",
      onUpdate: () => {
        const lineWidth = line.offsetWidth;
        stepRefs.current.forEach((step) => {
          const stepCenter = step.offsetLeft + step.offsetWidth / 2;
          if (lineWidth >= stepCenter) {
            gsap.to(step, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.3,
              ease: "power1.out",
            });
          } else {
            gsap.to(step, {
              autoAlpha: 0,
              scale: 0.75,
              duration: 0,
              ease: "power1.in",
            });
          }
        });
      },
    });
  }, []);

  return (
    <div className="flex flex-col w-full h-[250vh] bg-gray-100 overflow-hidden">
      {/* Heading */}
      <h2
        id="timeline-heading"
        className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-20 text-black"
      >
        How to <span className="text-[#915EFF]">Start Earning</span>
      </h2>

      {/* Timeline Container */}
      <div
        ref={containerRef}
        className="relative flex justify-evenly items-center mx-auto w-full max-w-6xl h-32 sm:h-40 px-2"
      >
        {/* Base line */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-300 z-0" />

        {/* Active progress line */}
        <div
          ref={lineRef}
          className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 origin-left z-10"
        />

        {/* Steps */}
        {steps.map((step, index) => (
          <div
            key={step.id}
            ref={(el) => (stepRefs.current[index] = el)}
            className="flex flex-col items-center opacity-0 transform scale-75 relative z-20 mt-[25px] sm:mt-[35px]"
          >
            {/* Icon wrapper */}
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mb-3 sm:mb-4 shadow-lg z-10 bg-white">
              <Image
                src={step.img}
                alt="step"
                width={60}
                height={60}
                className="sm:w-[80px] sm:h-[80px] object-contain"
              />
            </div>

            {/* Text */}
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 text-center leading-snug max-w-[120px] sm:max-w-[160px]">
              {step.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowToStartTimeline;
