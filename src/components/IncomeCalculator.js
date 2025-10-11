"use client";
import { useState } from "react";

const categories = [
  { name: "Banking Services", key: "banking" },
  { name: "Utility Services", key: "utility" },
  { name: "Insurance", key: "insurance" },
  { name: "Travel", key: "travel" },
];

const IncomeCalculator = () => {
  const [inputs, setInputs] = useState({
    banking: { tx: 10, avg: 100 },
    utility: { tx: 5, avg: 200 },
    insurance: { tx: 2, avg: 500 },
    travel: { tx: 1, avg: 1000 },
  });

  const handleChange = (key, field, value) => {
    setInputs((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: Number(value),
      },
    }));
  };

  const calculateIncome = () => {
    let total = 0;
    for (let cat of categories) {
      const { tx, avg } = inputs[cat.key];
      total += tx * avg * 0.01; // 🔑 example 1% commission
    }
    return total;
  };

  const dailyIncome = calculateIncome();
  const monthlyIncome = dailyIncome * 30;

  return (
    <div className="w-full max-w-6xl mx-auto my-12 p-6">
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Know Your Income
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Estimate your earnings from daily transactions across multiple
          services.
        </p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.key}
            className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-white/20 hover:scale-[1.02] transition-transform duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {cat.name}
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Daily Transactions
                </label>
                <input
                  type="number"
                  value={inputs[cat.key].tx}
                  onChange={(e) => handleChange(cat.key, "tx", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Avg Transaction Amount (₹)
                </label>
                <input
                  type="number"
                  value={inputs[cat.key].avg}
                  onChange={(e) => handleChange(cat.key, "avg", e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
              <div className="text-right font-semibold text-green-700">
                Income: ₹
                {(inputs[cat.key].tx * inputs[cat.key].avg * 0.01).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Results */}
      <div className="mt-10 text-center">
        <div className="inline-block bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-[2px] rounded-2xl">
          <div className="bg-white/90 backdrop-blur-sm px-10 py-6 rounded-2xl">
            <p className="text-xl font-semibold text-gray-800">
              Estimated Daily Income:{" "}
              <span className="text-green-700 font-bold">
                ₹{dailyIncome.toFixed(2)}
              </span>
            </p>
            <p className="text-lg text-gray-600 mt-2">
              Monthly Income:{" "}
              <span className="text-green-600 font-bold">
                ₹{monthlyIncome.toFixed(2)}
              </span>
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6">
          <button className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:scale-105 transition-transform duration-300">
            Join Now & Start Earning
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomeCalculator;
