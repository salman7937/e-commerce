// FlashSalesNavbar.tsx

"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import leftarrow from "@/app/images/Left arrow.png";
import rightarrow from "@/app/images/right arrow.png";

 const FlashSales = ({ onPrev, onNext }: { onPrev: () => void, onNext: () => void }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

   useEffect(() => {
     // 🔧 Target time 5 minutes from now (for testing)
     const targetDate = new Date(Date.now() + 1500 * 60 * 1000).getTime();
 
     console.log("Target Date:", new Date(targetDate).toString());
 
     const interval = setInterval(() => {
       const now = new Date().getTime();
       const difference = targetDate - now;
 
      //  console.log("Now:", new Date(now).toString());
      //  console.log("Difference:", difference);
 
       if (difference <= 0) {
         clearInterval(interval);
         setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
       } else {
         const days = Math.floor(difference / (1000 * 60 * 60 * 24));
         const hours = Math.floor(
           (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
         );
         const minutes = Math.floor(
           (difference % (1000 * 60 * 60)) / (1000 * 60)
         );
         const seconds = Math.floor((difference % (1000 * 60)) / 1000);
 
         setTimeLeft({ days, hours, minutes, seconds });
       }
     }, 1000);
 
     return () => clearInterval(interval);
   }, []);

  const handlePrev = () => {
    if (onPrev) onPrev();
  };

  const handleNext = () => {
    if (onNext) onNext();
  };

  return (
    <div className="mt-[154px] px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-[87px]  ">

      <div className="flex flex-col gap-6">

        
        <div className="flex items-center gap-[10px]">
          <div className="bg-red-500 rounded-[4px] h-[40px] w-[20px]"></div>
          <h2 className="text-red-500 text-[16px] font-semibold ml-2">Today’s</h2>
        </div>

        <h1 className="text-4xl font-semibold">Flash Sales</h1>
      </div>



      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 flex-1 mt-5">

        <div className="flex space-x-4 items-center">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => {
            const timeValue = [
              timeLeft.days,
              timeLeft.hours,
              timeLeft.minutes,
              timeLeft.seconds,
            ][i];

            return (
              <div className="text-center" key={label}>
                <span className="text-[12px] text-[#000000] font-medium">
                  {label}
                </span>
                <p className="text-[32px] font-bold text-[#000000]">
                  {String(timeValue).padStart(2, "0")}
                  {i < 3 ? ":" : ""}
                </p>
              </div>
            );
          })}
        </div>


        <div className="sm:flex space-x-2 justify-end hidden">
          <button className="bg-gray-200 p-2 rounded-full" onClick={handlePrev}>
            <Image src={leftarrow} alt="leftarrow" />
          </button>
          <button className="bg-gray-200 p-2 rounded-full"onClick={handleNext} >
            <Image src={rightarrow} alt="rightarrow" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashSales;
