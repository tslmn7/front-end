"use client";

import { useState } from "react";
import Data from "../utils/data.json";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredData = Data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black px-4 py-6 sm:px-6 md:px-8">
      {/* Header */}
      

      {/* Search Bar */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="🔍 Search by name..."
          className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-gray-400 p-4 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition text-sm sm:text-base"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="bg-cyan-500 hover:bg-cyan-600 active:scale-95 transition-all duration-200 text-white px-6 py-4 rounded-2xl font-semibold shadow-lg w-full sm:w-auto">
          Search
        </button>
      </div>

      {/* Cards */}
      {filteredData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-6">
          {filteredData.map((item) => (
            <div
              key={item.id}
              className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-52 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 break-words">
                  {item.name}
                </h2>

                <p className="text-gray-300 text-sm mb-1 break-all">
                  📧 {item.email}
                </p>

                <p className="text-gray-500 text-sm break-all">
                  🔒 {item.password}
                </p>

                {/* Button */}
                <button className="mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-md">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-400 text-xl sm:text-2xl mt-20">
          No data found
        </div>
      )}
    </div>
  );
}