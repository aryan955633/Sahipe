import React from "react";
import { ChevronUp, ChevronDown, MessageCircle, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h3 className="text-white text-xl mb-4 text-left  mpx-4 py-2 inline-block rounded hover:underline cursor-pointer">
            About Company
          </h3>
          <div className="flex gap-6 text-gray-400 text-sm  ">
            {/* Left column */}
            <div className="space-y-2 w-fit">
              <p className="hover:underline cursor-pointer">Blog</p>
              <p className="hover:underline cursor-pointer">Career</p>
              <p className="hover:underline cursor-pointer">Privacy</p>
              <p className="hover:underline cursor-pointer">About Us</p>
            </div>
               
            {/* Right column */}
            <div className="space-y-2  ">
              <p className="hover:underline cursor-pointer">Gallery</p>
              <p className="hover:underline cursor-pointer">Awards</p>
              <p className="hover:underline cursor-pointer">
                Terms & Conditions
              </p>
              <p className="hover:underline cursor-pointer">Key Management</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-xl mb-4 text-left  mpx-4 py-2 inline-block rounded hover:underline cursor-pointer">
            Quick Links
          </h3>{" "}
          <ul className="space-y-2 text-gray-400 text-sm  ">
            {[
              "User Agreement",
              "Associate Channel",
              "Distributor Program",
              "Frequently Asked Questions",
            ].map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300 hover:underline cursor-pointer "
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info with Icons */}
        <div>
          <h3 className="text-white text-xl mb-4 text-left  mpx-4 py-2 inline-block rounded hover:underline cursor-pointer">
            Contact Us
          </h3>{" "}
          <ul className="text-gray-400 text-sm space-y-2">
            <li className="flex items-start space-x-3">
              {/* Address Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 flex-shrink-0 mt-1"
                viewBox="0 0 24 24"
                fill="#EA4335"
                stroke="none"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z" />
              </svg>
              <span>
               Unit No. 502, Time House, Plot No. 5, Wazirpur Community Centre, WIA,
                Delhi-110052.
              </span>
            </li>

            <li className="flex items-center space-x-3">
              {/* Phone Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 flex-shrink-0"
                viewBox="0 0 24 24"
              >
                <defs>
                  <linearGradient
                    id="phoneGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#phoneGradient)"
                  d="M21 16.5c-1.25 0-2.45-.2-3.57-.58a1.25 1.25 0 0 0-1.23.27l-2.2 2.2a15.05 15.05 0 0 1-6.59-6.59l2.2-2.2a1.25 1.25 0 0 0 .27-1.23 11.48 11.48 0 0 1-.58-3.57A1.25 1.25 0 0 0 8.25 3H4.5A1.25 1.25 0 0 0 3.25 4.25C3.25 14.52 9.48 20.75 19.75 20.75A1.25 1.25 0 0 0 21 19.5v-3.75a1.25 1.25 0 0 0-1.25-1.25z"
                />
              </svg>
              <span>+919211275959</span>
            </li>

            <li className="flex items-center space-x-3">
              {/* Email Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="#4285F4"
                stroke="none"
              >
                <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
              </svg>
              <span>care@sahipe.com</span>
            </li>
          </ul>
        </div>

        <div className="div">
          {/* Social Media */}
          <div>
            <h3 className="text-white text-xl mb-4 text-left  mpx-4 py-2 inline-block rounded hover:underline cursor-pointer">
              Follow Us
            </h3>

            <div className="flex space-x-6">
              {[
                {
                  href: "https://www.facebook.com/people/Sahi-PE/61551721091396/",
                  label: "Facebook",
                  fill: "#1877F2",
                  path: "M22.675 0h-21.35C.597 0 0 .597 0 1.333v21.333C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.658-4.788 1.325 0 2.466.099 2.796.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12V24h6.116c.728 0 1.324-.597 1.324-1.334V1.333C24 .597 23.403 0 22.675 0z",
                },
                {
                  href: "#",
                  label: "Twitter",
                  fill: "#1DA1F2",
                  path: "M24 4.557a9.828 9.828 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724c-.951.564-2.005.974-3.127 1.195a4.916 4.916 0 0 0-8.384 4.482A13.937 13.937 0 0 1 1.67 3.149a4.916 4.916 0 0 0 1.523 6.557 4.9 4.9 0 0 1-2.228-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.934 4.934 0 0 1-2.224.084 4.919 4.919 0 0 0 4.59 3.42 9.867 9.867 0 0 1-6.102 2.105c-.396 0-.79-.023-1.17-.067a13.945 13.945 0 0 0 7.557 2.213c9.054 0 14.002-7.5 14.002-14 0-.213-.005-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z",
                },
                {
                  href: "https://in.linkedin.com/company/spectrumdelhi",
                  label: "LinkedIn",
                  fill: "#0A66C2",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.446-2.136 2.939v5.667h-3.554V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.368-1.85 3.602 0 4.268 2.369 4.268 5.455v6.286zM5.337 7.433a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.543C0 23.223.792 24 1.771 24h20.451C23.2 24 24 23.223 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
                },
                {
                  href: "#",
                  label: "Instagram",
                  fill: "#E4405F",
                  path: "M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5zm8.75 2a1 1 0 110 2 1 1 0 010-2zm-4.25 2.75a4.75 4.75 0 110 9.5 4.75 4.75 0 010-9.5zm0 1.5a3.25 3.25 0 100 6.5 3.25 3.25 0 000-6.5z",
                },

                {
                  href: "#",
                  label: "Sitemap",
                  fill: "#0ea5e9", // sky blue
                  path: "M3 13h4v-2H3v2zm0 4h4v-2H3v2zm6-10h4v2h-4V7zm0 4h4v2h-4v-2zm6-8v6h-4V5h-2v6h-4v2h4v6h2v-6h4v-2h-4V5h4z",
                },
              ].map(({ href, label, fill, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transform transition duration-300 hover:scale-110 hover:opacity-80"
                >
                  <svg
                    className="w-6 h-6"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill={fill}
                  >
                    <title>{label}</title>
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <img
            src="/footerimage.webp"
            alt="Certification or Partner Logo"
            className="w-80 h-30 rounded-lg shadow-md mt-4"
          />
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm select-none">
        &copy; {new Date().getFullYear()} Sahi Pay. All rights reserved.
      </div>
    </footer>
  );
}


    //       {/* Title aligned to left */}
    // <div className="w-full text-left px-4 sm:px-0">
    //   <h3 className="text-2xl sm:text-3xl font-bold text-gray-700 ">
    //     {section.title}
    //   </h3>
    // </div>