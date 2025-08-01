// components/DiscountBanner.tsx
import React from "react";

const DiscountBanner = () => {
  return (
    <div className="bg-gradient-to-r from-pink-500 to-yellow-400 text-white p-6 rounded-xl shadow-lg my-8 mx-4 text-center">
      <h2 className="text-3xl font-bold mb-2">🎉 Big Summer Sale!</h2>
      <p className="text-lg">Get up to <span className="font-bold text-2xl">60% OFF</span> on selected products!</p>
      <p className="mt-2 text-sm italic">*Offer valid till July 31, 2025</p>
    </div>
  );
};

export default DiscountBanner;
