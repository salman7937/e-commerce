"use client";
import React from "react";
import Image from "next/image";
import phone from "@/public/images/phone.png";
import computer from "@/public/images/computer.png";
import smartwatch from "@/public/images/smartwatch.png";
import Camera from "@/public/images/computer.png";
import Headphone from "@/public/images/Headphone.png";
import Gamingpad from "@/public/images/gaming pad.png";
import leftarrow from "@/app/images/Left arrow.png";
import rightarrow from "@/app/images/right arrow.png";

function Catagory() {




  
  const categories = [
  { title: "Phones", image: phone },
  { title: "computer", image: computer },
  { title: "smartwatch", image: smartwatch },
  { title: "Cameras", image: Camera },
  { title: "Headphone", image: Headphone },
  { title: "Gamingpad", image: Gamingpad },
];
  return (
    <div className="mt-[140px] px-4">
     
      <div className="flex items-center gap-[10px]">
         <div className="bg-red-500 rounded-[4px] h-[40px] w-[20px]"></div>
        <h2 className="text-[16px] font-semibold text-red-500">Categories</h2>
      </div>

    
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-2">
        <h3 className="text-3xl md:text-4xl font-semibold">
          Browse By Category
        </h3>

        <div className=" space-x-2 sm:flex hidden ">
          <button className="bg-gray-200 p-2 rounded-full">
            <Image src={leftarrow} alt="leftarrow" />
          </button>
          <button className="bg-gray-200 p-2 rounded-full">
            <Image src={rightarrow} alt="rightarrow" />
          </button>
        </div>
      </div>

     
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 place-items-center md:gap-[30px] md:flex md:justify-center
       cursor-pointer">
       {categories.map((category, index) => (
          <div
            key={index}
            className="group border border-gray-300 w-full max-w-[170px] h-[145px] flex flex-col justify-center items-center gap-[6px] rounded-[4px] hover:bg-[#DB4444] duration-300"
          >
            <Image
              src={category.image}
              alt={category.title}
              className="group-hover:brightness-0 group-hover:invert transition duration-300"
            />

            <h5 className="text-black group-hover:text-white transition duration-300">
             {category.title}
            </h5>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catagory;