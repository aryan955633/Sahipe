"use client";
import Image from "next/image";
const SupportSection = () => {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-6">
        {/* Left column: Text */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Dedicated <span className="text-green-800 underline">Support</span>{" "}
            You Can Rely On
          </h2>
          <p className="text-lg text-gray-600 mb-4">
            We believe your business deserves fast and reliable support — that’s
            why our team is always here to help.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-[#915EFF] font-bold mr-2">✓</span>
              24/7 Dedicated Customer Assistance
            </li>
            <li className="flex items-start">
              <span className="text-[#915EFF] font-bold mr-2">✓</span>
              Instant Problem Resolution — No Delays
            </li>
            <li className="flex items-start">
              <span className="text-[#915EFF] font-bold mr-2">✓</span>
              Human-first Approach — We Care About Your Growth
            </li>
            <li className="flex items-start">
              <span className="text-[#915EFF] font-bold mr-2">✓</span>
              Trusted by Thousands of Happy Customers
            </li>
          </ul>
        </div>

        {/* Right column: Image */}
        <div className="relative w-full h-80 md:h-[450px]">
          <Image
            src="/support/support.webp"
            alt="Dedicated Support"
            fill
            className="object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
