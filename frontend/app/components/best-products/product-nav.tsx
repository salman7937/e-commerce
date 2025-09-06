import React from 'react';

function ProductNav() {
  return (
    <div className="flex flex-col mt-10 w-full px-4">
    
      <div className="flex items-center gap-2 sm:gap-[10px]">
        <div className="bg-red-500 rounded-[4px] h-5 w-[10px] sm:h-[40px] sm:w-[20px]"></div>
        <h3 className="text-sm sm:text-[16px] font-semibold text-[#DB4444]">
          This month
        </h3>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Best Selling Products
        </h1>

        <div className="sm:w-auto w-full">
          <button className="w-full sm:w-[176px] bg-[#DB4444] text-white px-4 py-3 rounded text-center">
            View All
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductNav;
