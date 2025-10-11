"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
//import { FaQuoteLeft } from "react-icons/fa";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Horizontal scroll testimonials
const testimonials = [
  {
    name: "Rohit Sharma",
    role: "VP, EventX India",
    username: "@rohitsharma",
    avatar: "https://avatar.iran.liara.run/public/38",
    feedback:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores!",
  },
  {
    name: "Nisha Verma",
    role: "Bride, Jaipur Wedding",
    username: "@nishaverma",
    avatar: "https://avatar.iran.liara.run/public/51",
    feedback:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores!",
  },
  {
    name: "Aman Mehta",
    role: "Manager, Sports Authority",
    username: "@amanmehta",
    avatar: "https://avatar.iran.liara.run/public/36",
    feedback:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores!",
  },
  {
    name: "Aman Mehta",
    role: "Manager, Sports Authority",
    username: "@amanmehta",
    avatar: "https://avatar.iran.liara.run/public/36",
    feedback:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores!",
  },
  {
    name: "Aman Mehta",
    role: "Manager, Sports Authority",
    username: "@amanmehta",
    avatar: "https://avatar.iran.liara.run/public/36",
    feedback:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod dolores!",
  },
];

// Card component
const TestimonialCard = ({ t }) => (
  <div className="testimonial-card relative bg-slate-200 flex flex-col justify-between rounded-2xl p-6 text-left shadow-md max-w-[300px] sm:max-w-[400px] flex-shrink-0">
    <div>
      <div className="text-4xl">
        <Quote className="text-[#FF8C00]" />
      </div>
      <p className="text-neutral-800 text-lg font-medium leading-relaxed my-6">
        {t.feedback}
      </p>
    </div>
    <div>
      <div className="h-1 bg-[#FF8C00] rounded-2xl"></div>
      <div className="flex items-center gap-3 mt-4">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-neutral-800">{t.name}</h4>
          <p className="text-sm text-gray-500">{t.username || t.role}</p>
        </div>
      </div>
    </div>
  </div>
);

export default function TestimonialsSection() {
  const headingRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const cards = gsap.utils.toArray(".testimonial-card");

    // Total width of all cards including gaps
    const totalWidth = container.scrollWidth;

    // Sticky heading
    gsap.to(headingRef.current, {
      scrollTrigger: {
        trigger: headingRef.current,
        start: "top 150",
        end: () => "+=" + totalWidth,
        pin: true,
        pinSpacing: false,
      },
    });

    // Horizontal scroll
    gsap.to(cards, {
      xPercent: -100 * (cards.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "center-=20 center",
        end: () => "+=" + totalWidth,
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });
  }, []);

  return (
    <section className="relative w-full bg-gray-100 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2
          ref={headingRef}
          className="text-3xl md:text-4xl font-bold text-neutral-800 mb-12"
        >
          What Our <span className="text-[#FF8C00]">customers Say</span>
        </h2>

        {/* Horizontal Cards Container */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden"
          style={{ height: "400px" }}
        >
          <div className="flex gap-8 absolute top-0 left-0 h-full">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px]"></div>
    </section>
  );
}
