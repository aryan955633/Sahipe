"use client";
import React, { useEffect } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(SplitText);

const Hero = () => {
  useEffect(() => {
    // Animate paragraph words
    const paraSplit = new SplitText(".hero-para", { type: "words" });
    gsap.from(paraSplit.words, {
      y: 40,
      opacity: 0,
      stagger: 0.05,
      ease: "power3.out",
      delay: 0.5,
      duration: 1,
    });
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center bg-gradient-to-r from-purple-950 via-indigo-900 to-blue-950">
      <main className="grid  mx-auto mt-24 md:mt-32 px-4 md:px-0 grid-cols-1 md:grid-cols-2 gap-8 items-center pb-5">
        {/* Text Content */}
        <motion.div
          className="flex flex-col items-center sm:items-start mx-auto gap-6 md:gap-10 order-1 md:order-1"
          initial={{ x: -100, y: 50, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light
          bg-gradient-to-r from-white via-green-200 to-blue-200
          bg-clip-text text-transparent leading-tight break-words text-center sm:text-left"
          >
            Sahipe
          </h1>

          <p className="hero-para text-white text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-md text-center sm:text-left">
            We are the ones who make your life easy and give you the authority
            to control digitalization. With us, you can grow your business and
            earn as much as you want. Become part of Sahipe and increase your
            income by giving the services of payment and recharges, micro-ATM,
            Adhaar biometric devices, and more.
          </p>
          {/* ////Link On Button////// */}
           <Link href="https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw">

          <button className="bg-gradient-to-r from-white via-green-200 to-blue-200 text-gray-800 font-semibold px-4 py-2 sm:px-5 sm:py-2 rounded-lg mt-4 hover:scale-105 transition-transform">
            Get Started Now
          </button>
                </Link>
        </motion.div>

        {/* Image */}
        <motion.div
          className="flex items-center justify-center md:justify-end order-2 md:order-2 w-full"
          initial={{ x: 100, y: 50, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          <Image
            src="/hero1.png"
            alt="hero"
            width={600}
            height={600}
            className="w-full max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-xl"
          />
        </motion.div>
      </main>
    </div>
  );
};

export default Hero;
