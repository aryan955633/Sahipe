"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServiceCard from "./ui/ServiceCard";

gsap.registerPlugin(ScrollTrigger);

export default function Roadmap({ triggerAnimation }) {
  useEffect(() => {
    if (!triggerAnimation) return; // ⛔️ Wait until heading is sticky

    const sections = gsap.utils.toArray(".section");

    // ✅ Pin the FIRST section until the last finishes
    ScrollTrigger.create({
      trigger: sections[1],
      start: "top center",
      endTrigger: sections[sections.length - 1],
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
    });
  }, [triggerAnimation]);

  return (
    <div className="w-full flex flex-col mt-10 items-center justify-center">
      {/* ✅ First section (pinned by GSAP, no sticky CSS) */}
      <div className="section h-[500px] z-20 flex items-center justify-center text-white text-4xl font-bold bg-purple-600">
        
      </div>

      {/* ✅ Scroll-controlled sections */}
      <div className="section h-[500px] bg-blue-500 flex items-center justify-center text-white text-4xl font-bold">
        MongoDB Roadmap - Phase 2
      </div>
      <div className="section h-[500px] bg-green-500 flex items-center justify-center text-white text-4xl font-bold">
        MongoDB Roadmap - Phase 3
      </div>
    </div>
  );
}
