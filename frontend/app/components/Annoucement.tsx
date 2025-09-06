"use client";
import { useState } from "react";

export default function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className=" w-full bg-black text-cover text-white relative px-10 py-2 text-sm flex items-center">
      <div className="w-full text-center  gap-2">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
        <a href="#" className="font-semibold underline ml-1">ShopNow</a>
      </div>
      <div className="absolute right-4">
        <button
          onClick={toggleDropdown}
          className="flex items-center space-x-1 focus:outline-none"
        >
          <span>English</span>
          <svg
            className={`w-4 h-4 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <ul className="absolute right-0 mt-2 w-28 bg-white text-black rounded shadow-lg z-10">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">English</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Urdu</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Arabic</li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">French</li>
          </ul>
        )}
      </div>
    </div>
  );
}
