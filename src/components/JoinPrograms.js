"use client";
import { motion } from "framer-motion";

const programs = [
  {
    type: "Retailer",
    title: "EARN UPTO ₹ 60,000/Month",
    description:
      "Maximize your store’s potential with our digital suite! Manage credit, customers, & payments effortlessly. Earn more by offering our financial & digital commerce services. Be the go-to financial expert in your neighborhood! All types of retailers can join us.",
    categories: [
      "Teachers",
      "Kirana Shops",
      "Medical Shop",
      "Graduate Candidate",
      "Tailoring Shop",
      "Insurance Agency",
      "Travel Agency",
      "Mobile Recharge Center",
    ],
  },
  {
    type: "Distributor",
    title: "EARN UPTO ₹ 1,00,000/Month",
    description:
      "Grow your income through your distribution business. Join the SpectrumPay services network and earn upto 19% monthly return on your investment. Both retailers and distributors can enjoy the advantages of our services. Connect with the large audience with 0 capital requirements and earn more than ₹ 1,00,000 per month.",
    categories: ["Telecom", "Pharma", "Retail", "Grih Udyog", "Grih Udyog"],
  },
];

const JoinProgramsCardStyle = () => {
  return (
    <section className="bg-gray-100 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card 1 */}
        <div
          className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-105 flex flex-col h-full"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          {/* Header */}
          <div className="bg-blue-100 py-4">
            <h2 className="text-blue-900 font-bold text-2xl text-center">
              I Retailer
            </h2>
          </div>

          {/* Image */}
          <img
            src="/card1logo.jpg"
            alt="Retailer"
            className="w-full h-48 object-contain p-4"
          />

          {/* Content */}
          <div className="px-6 py-4 flex flex-col flex-grow">
            <h3 className="font-bold text-xl text-green-600 mb-2">
              EARN UPTO ₹ 60,000/Month
            </h3>

            <p className="text-gray-700 text-sm leading-relaxed flex-grow">
              Maximize your store’s potential with our digital suite! Manage
              credit, customers, & payments effortlessly. Earn more by offering
              our financial & digital commerce services. Be the go-to financial
              expert in your neighborhood.
              <br />
              All types of retailers can join us.
            </p>

            {/* List */}
            <ul className="mt-4 list-disc list-inside text-gray-700 text-sm space-y-1 text-left">
              <li>Teachers</li>
              <li>Kirana Shop</li>
              <li>Medical Shop</li>
              <li>Tailoring Shop</li>
            </ul>
         
          </div>
          
        </div>

        {/* Card 2 */}
        <div
          className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-105 flex flex-col h-full"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          {/* Header */}
          <div className="bg-blue-100 py-4">
            <h2 className="text-blue-900 font-bold text-2xl text-center">
              I Distributor
            </h2>
          </div>

          {/* Image */}
          <img
            src="/card2logo.png"
            alt="Distributor"
            className="w-full h-48 object-contain p-4"
          />

          {/* Content */}
          <div className="px-6 py-4 flex flex-col flex-grow">
            <h3 className="font-bold text-xl text-green-600 mb-2">
              EARN UPTO ₹ 1,00,000/Month
            </h3>

            <p className="text-gray-700 text-sm leading-relaxed flex-grow">
              Grow your income through your distribution business. Join the
              SpectrumPay network and earn over 18% monthly returns on your
              investment. With just ₹10,000 capital, reach 10,000+ customers and
              earn more than ₹1,00,000/month.
            </p>

            {/* List */}
            <ul className="mt-4 list-disc list-inside text-gray-700 text-sm space-y-1 text-left">
              <li>Telecom</li>
              <li>Pharma</li>
              <li>Retail</li>
              <li>Grih Udyog</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinProgramsCardStyle;
