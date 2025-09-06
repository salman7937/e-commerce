'use client';
import React from 'react';
import Image from 'next/image';

function Arrival() {
  return (
    <div className='mt-10 sm:mt-[71px] px-4 max-w-7xl mx-auto'>
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="bg-red-500 rounded h-6 w-2"></div>
        <h2 className="text-base font-semibold text-red-500">Featured</h2>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-2">
        <h3 className="text-3xl md:text-4xl font-semibold">New Arrival</h3>
      </div>

      {/* Main Grid */}
      <div className='flex flex-col lg:flex-row gap-6 mt-8 flex-wrap'>
        {/* PlayStation Card */}
        <div className='relative bg-black w-full lg:w-[576px] h-[400px] lg:h-[600px] rounded overflow-hidden flex justify-end flex-col'>
          <Image src="/images/playstation.png" alt='PlayStation' fill className='object-cover' />
          <div className='z-10 p-6 md:ml-8 md:mb-8 text-white space-y-4 bg-gradient-to-t from-black/60 to-transparent'>
            <h1 className='text-xl sm:text-2xl font-semibold'>Playstation 5</h1>
            <p>
              Black and white version of the playstation 5 <br className='hidden sm:block' />
              coming out of sale
            </p>
            <button className='border-b border-gray-400 w-fit'>Shop now</button>
          </div>
        </div>

        {/* Right Side: Women's Collection + 2 Small Boxes */}
        <div className='flex flex-col gap-6 w-full lg:w-[576px]'>

          {/* Women's Collection */}
          <div className='relative bg-black h-[284px] rounded overflow-hidden flex justify-end flex-col'>
            <Image src="/images/women.png" alt='Women' fill className='object-cover' />
            <div className='z-10 p-6 md:ml-8 md:mb-8 text-white space-y-2 bg-gradient-to-t from-black/60 to-transparent'>
              <h1 className='text-xl sm:text-2xl font-semibold'>Women&apos;s Collections</h1>
              <p>
                Featured Women Collections that <br className='hidden sm:block' />
                give you another vibe
              </p>
              <button className='border-b border-gray-400 w-fit'>Shop now</button>
            </div>
          </div>

          {/* Speaker & Perfume Cards */}
          <div className='flex flex-col sm:flex-row gap-6'>
            {/* Speaker */}
            <div className='relative bg-black h-[284px] w-full sm:w-1/2 rounded overflow-hidden flex justify-end flex-col'>
              <Image src="/images/small speaker.png" alt='Speaker' fill className='object-cover' />
              <div className='z-10 p-4 text-white space-y-1 bg-gradient-to-t from-black/60 to-transparent'>
                <h1 className='text-lg font-semibold'>Speakers</h1>
                <p>Amazon wireless speakers</p>
                <button className='border-b border-gray-400 w-fit'>Shop now</button>
              </div>
            </div>

            {/* Perfume */}
            <div className='relative bg-black h-[284px] w-full sm:w-1/2 rounded overflow-hidden flex justify-end flex-col'>
              <Image src="/images/perfume.png" alt='Perfume' fill className='object-cover' />
              <div className='z-10 p-4 text-white space-y-1 bg-gradient-to-t from-black/60 to-transparent'>
                <h1 className='text-lg font-semibold'>Perfume</h1>
                <p>GUCCI INTENSE OUD EDP</p>
                <button className='border-b border-gray-400 w-fit'>Shop now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Arrival;
