"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LifeBuoy, ChevronDown } from "lucide-react";

const menus = [
  {
    title: "Banking",
    href: "/services/banking",
    items: [
      { name: "AEPS", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "DMT", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "CMS", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Micro ATM", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Open Account", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
    ],
  },
  {
    title: "Bills",
    href: "/services/bills",
    items: [
      { name: "Electricity", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Mobile Recharge", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Gas", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Fas Tag", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
      { name: "Other bills", href: "https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw" },
    ],
  },
  {
    title: "Insurance",
    href: "/services/insurance",
    items: [
      { name: "LIC", href: "https://beemaaa.com/home" },
      { name: "Health Insurance", href: "https://beemaaa.com/home/health-Insurance" },
      { name: "Motor Insurance", href: "https://beemaaa.com/home/Car_Insurance" },
      { name: "Term Insurance", href: "https://beemaaa.com/home/term-life" },
    ],
  },
  {
    title: "Investment",
    href: "/services/investment",
    items: [
      { name: "Demat", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
       { name: "Fixed Deposits", href: "https://www.shriramfinance.in/fixed-deposit?PartnerCode=DEBMUM132&SubPartnerCode=" },
      { name: "Mutual Funds", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
      { name: "NPS", href: "https://investesy.in/mutual-funds/" },
      { name: "Bonds", href: "https://investesy.investwell.app/app/#/kycOnBoarding/mobileSignUp" },
    ],
  },
  {
    title: "Loans",
    href: "/services/loans",
    items: [
      { name: "Personal Loan", href: "https://udhary.com/personal-loan/" },
      { name: "Home Loan", href: "https://udhary.com/home-loan/" },
      { name: "Car Loan", href: "https://udhary.com/vehicle-loan/" },
      { name: "Business Loan", href: "https://udhary.com/busines-loan/" },
      { name: "Loan Against Property", href: "/services/loans/property" },
    ],
  },
  {
    title: "Travel",
    href: "/services/travel",
    items: [
      { name: "Flights Tickets", href: "https://www.spectrumtravel.in/flight-booking" },
      { name: "Trains Tickets", href: "https://www.spectrumtravel.in/" },
      { name: "Hotels Booking", href: "https://www.spectrumtravel.in/hotel-booking" },
      { name: "Rental Car", href: "https://www.spectrumtravel.in/car-booking" },
    ],
  },
];

const dropdownVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.2 } },
};

const NavBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopOpenMenu, setDesktopOpenMenu] = useState(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState(null);

  const toggleMobileAccordion = (index) => {
    setMobileOpenIndex(mobileOpenIndex === index ? null : index);
  };

  return (
    <nav className="w-full fixed top-0 md:top-6 md:rounded-3xl flex items-center justify-between px-4 bg-gradient-to-r from-yellow-100/60 via-green-100/60 to-blue-200/60 bg-clip-padding backdrop-filter backdrop-blur-sm z-50">
      {/* Logo */}
      <Link href="/">
        <img
          src="/sahipe_hindi.png"
          alt="Logo"
          className="h-16 sm:h-12 md:h-14 w-auto"
        />
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-6 font-semibold">
        {menus.map((menu, i) => (
          <li
            key={i}
            className="relative flex items-center"
            onMouseEnter={() => setDesktopOpenMenu(i)}
            onMouseLeave={() => setDesktopOpenMenu(null)}
          >
            <Link href={menu.href} className="flex items-center gap-1 text-black">
              {menu.title}
              <motion.div
                className="ml-1"
                animate={{ rotate: desktopOpenMenu === i ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </Link>

            <AnimatePresence>
              {desktopOpenMenu === i && (
                <motion.ul
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-12 w-44 rounded-md shadow-lg bg-white bg-opacity-95 backdrop-blur-sm border border-gray-100 font-medium z-20"
                >
                  {menu.items.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2 hover:bg-gray-200 text-gray-800 text-sm"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>

      {/* Right Buttons */}
      <div className="flex items-center space-x-2 z-10">
        <Link
          href=""
          className="hidden md:flex items-center gap-2 text-gray-800 hover:text-blue-600"
        >
          <LifeBuoy className="w-5 h-5 stroke-2" />
          Support
        </Link>
        <Link
          href="https://partner.sahipe.com/app/login"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-3 sm:px-4 rounded-md text-sm sm:text-base"
        >
          Login
        </Link>
        <Link
          href="https://partner.sahipe.com/app/register?_gl=1*oaqctf*_ga*OTQ1MjE2NjA1LjE3NTk3NDE3Nzg.*_ga_Q8RE0LFD21*czE3NTk4Mjc3OTIkbzMkZzAkdDE3NTk4Mjc3OTIkajYwJGwwJGgw"
          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-3 sm:px-4 rounded-md text-sm sm:text-base"
        >
          Get Started
        </Link>

        <button
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="md:hidden p-2 text-gray-800"
        >
          {drawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              className="absolute top-0 left-0 w-4/5 max-w-xs h-screen bg-white shadow-lg p-6 pt-16 overflow-y-auto"
              initial={{ x: "-100%" }}
              animate={{ x: 0, transition: { duration: 0.3 } }}
              exit={{ x: "-100%", transition: { duration: 0.2 } }}
              onClick={(e) => e.stopPropagation()}
            >
              <ul className="space-y-4">
                {menus.map((menu, i) => (
                  <li key={i}>
                    <button
                      onClick={() => toggleMobileAccordion(i)}
                      className="w-full flex justify-between items-center font-semibold text-gray-800 py-2 px-3 bg-gray-100 rounded-md hover:bg-gray-200"
                    >
                      {menu.title}
                      <motion.div
                        animate={{ rotate: mobileOpenIndex === i ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {mobileOpenIndex === i && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="pl-4 mt-2 space-y-2 overflow-hidden"
                        >
                          {menu.items.map((item, idx) => (
                            <li key={idx}>
                              <Link
                                href={item.href}
                                className="block text-gray-800 hover:text-blue-600 py-1"
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
