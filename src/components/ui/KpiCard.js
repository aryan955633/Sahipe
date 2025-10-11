"use client";
import Image from "next/image";

const KpiCard = ({ imageUrl, productName }) => {
  return (
    <div className="flex flex-col items-center justify-center bg-white rounded-2xl p-4 shadow-md w-full h-full">
      <div className="flex flex-col items-center gap-2">
        <img
          src={imageUrl}
          alt={productName}
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full object-cover"
        />
        <h2 className="text-sm sm:text-base md:text-lg font-semibold text-center">
          {productName}
        </h2>
      </div>
    </div>
  );
};

export default KpiCard;
