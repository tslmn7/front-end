"use client";
import { useState } from "react";
import Image from "next/image";
import Data from "../utils/data.json";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredData = Data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Search Bar */}
      <div className="mb-6 flex gap-3 items-center max-w-xl mx-auto">
        <input
          type="text"
          placeholder="Search by name..."
          className="flex-1 border border-gray-300 p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="bg-blue-500 hover:bg-blue-600 transition text-white px-5 py-3 rounded-lg shadow"
        >
          Search
        </button>
      </div>

      {/* Data Grid */}
      {filteredData.length > 0 ? (
        <div className="grid grid-cols-4 gap-4">
          {filteredData.map((item) => (
            <div
              className="border rounded-xl bg-white text-black p-4 shadow hover:shadow-lg transition"
              key={item.id}
            >
              <p className="font-semibold text-lg">{item.name}</p>
              <p className="text-sm text-gray-600">{item.email}</p>
              <p className="text-sm text-gray-400">{item.password}</p>

              <img
                src={item.image}
                alt={item.name}
                className="mt-3 rounded-lg w-full h-40 object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 text-xl mt-10">
          No data found
        </div>
      )}
    </div>
  );
}