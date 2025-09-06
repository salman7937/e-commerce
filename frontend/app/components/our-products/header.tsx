import Image from 'next/image';
import React from 'react';
import leftarrow from "@/app/images/Left arrow.png";
import rightarrow from "@/app/images/right arrow.png";

function Header() {
    return (
        <div className="mt-10 gap-6 w-full px-4">
            {/* Section Tagline */}
            <div className="flex items-center gap-2 sm:gap-[10px] ">
                <div className="bg-red-500 rounded-[4px] h-5 w-[10px] sm:h-[40px] sm:w-[20px]"></div>
                <h2 className="text-sm sm:text-[16px] font-semibold text-red-500   ">
                    Our products
                </h2>
            </div>

            {/* Heading and Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-2">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
                    Explore Our Products
                </h3>

                {/* Arrow Buttons (Hidden on mobile) */}
                <div className="hidden sm:flex space-x-2">
                    <button className="bg-gray-200 p-2 rounded-full">
                        <Image src={leftarrow} alt="leftarrow" />
                    </button>
                    <button className="bg-gray-200 p-2 rounded-full">
                        <Image src={rightarrow} alt="rightarrow" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Header;
