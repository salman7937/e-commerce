"use client";
import React, { useEffect, useState } from "react";
import speaker from "@/app/images/speaker.png";
import Image from "next/image";
import background from "@/app/images/bg.png";

function MusicBanner() {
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

      // console.log("Now:", new Date(now).toString());
      // console.log("Difference:", difference);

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

  return (
    <div className="mt-[140px] w-full max-w-[1170px] h-auto bg-black md:mx-auto flex flex-col md:flex-row justify-between items-center md:h-[500px] mx-1 my-1">
      <div className="flex flex-col gap-[32px] md:w-1/2">
        <h1 className="text-[#00FF66] text-[16px] font-semibold ml-0 md:ml-[56px] mt-6 md:mt-0 text-center md:text-left">
          Categories
        </h1>

        <p className="text-3xl md:text-5xl text-white font-semibold ml-0 md:ml-[56px] text-center md:text-left">
          Enhance your
          <br />
          Music Experience
        </p>

        <div className="flex justify-center md:justify-start space-x-4 items-center bg-white w-full md:w-[320px] h-[62px] ml-0 md:ml-[56px]">
          {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => {
            const timeValue = [
              timeLeft.days,
              timeLeft.hours,
              timeLeft.minutes,
              timeLeft.seconds,
            ][i];

            return (
              <div
                className="w-[60px] h-[60px] rounded-full bg-white shadow flex flex-col items-center justify-center"
                key={label}
              >
                <p className="text-[16px] font-bold text-black">
                  {String(timeValue).padStart(2, "0")}
                </p>
                <span className="text-[12px] text-black font-medium">
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        <div>
          <button className="bg-[#00FF66] text-white px-4 py-4 rounded w-[176px] md:ml-[56px] mt-[40px] mx-auto md:mx-0 block">
            Buy now!
          </button>
        </div>
      </div>

      <div className="relative w-full md:max-w-[600px] h-[300px] md:h-[420px] mt-10 md:mt-[40px] flex justify-center items-center">
        <Image
          src={background}
          alt="background"
          className="absolute z-0 scale-125 blur-xl w-full h-full object-cover"
        />
        <Image src={speaker} alt="speaker" className="z-10 relative" />
      </div>
    </div>
  );
}

export default MusicBanner;
