"use client";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const CalculateYourIncome = () => {
  const controls = useAnimation();
  const ref = useRef(null);

  // Trigger animation when section is in view (middle of viewport)
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // section hits viewport middle

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // Motion variants
  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={ref}
      className="relative w-full py-24 md:py-24 px-6 bg-green-800 overflow-hidden shadow-xl"
    >
      {/* Dark matte overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md"></div>

      <motion.div
        className="relative max-w-5xl mx-auto flex flex-col items-center text-center"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        {/* Punchline */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
          variants={item}
        >
          Turn <span className="text-yellow-300">Daily Transactions</span>
          <br /> Into{" "}
          <span className="underline decoration-yellow-300">Daily Income</span>
        </motion.h1>

        {/* Subline */}
        <motion.p
          className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl"
          variants={item}
        >
          Calculate how much you can earn every day with our Income Calculator —
          whether it’s banking, utilities, travel, or insurance services.
        </motion.p>

        {/* CTA Button */}
        <motion.div className="mt-8" variants={item}>
          <Link
            href="/income-calculator"
            className="inline-block px-8 py-4 rounded-full text-lg font-semibold text-slate-700 bg-white hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            Calculate My Income
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CalculateYourIncome;
