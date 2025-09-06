"use client"
import Cartdata from '@/app/components/cart/cart-data'
import { useRef } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Swiper, SwiperSlide } from 'swiper/react'
import FlashSales from "./flash-sales"
import ProductCart from './product-cart'
import Link from 'next/link'
import { useProduct } from "@/app/Contexts/productcontext";


function Cart() {
  const swiperRef = useRef<SwiperType | null>(null)
const buildFullProduct = (product: any) => {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    description: product.description || "No description available",
    images: product.images || [product.image || "/placeholder.jpg"],
    rating: product.rating.toString() || "0",
    reviews: product.reviews.toString() || "0",
    stockStatus: product.stockStatus || "In Stock",
    colors: product.colors || ["black","red"],
    sizes: product.sizes || ["M"],
  };
};
  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev()
    }
  }

  
  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext()
    }
  }
const { setSelectedProduct } = useProduct();
return (
  <div className='flex flex-col gap-10 '>
    <div className='ml-7 md:ml-0'>
      <FlashSales onPrev={handlePrev} onNext={handleNext} />
    </div>





    <div className="flex flex-col gap-4 px-4 mt-6 ml-3 md:hidden">
  {Cartdata?.map((product) => (
    <Link
      key={product.id}
      href={`/product/${product.id}`}
      onClick={() => setSelectedProduct(buildFullProduct(product))}
    >
      <div>
        <ProductCart product={product} />
      </div>
    </Link>
  ))}
</div>



    <div className="hidden md:flex flex-col md:flex-row ml-7 md:ml-0 md:gap-4 grid-cols-1 sm:grid-cols-2 gap-4 mt-6 px-4 cursor-pointer">
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={24}
        slidesPerView={4}
        className="bg-transparent "
      >
        {Cartdata?.map((product) => (
         <SwiperSlide key={product?.id} className="!w-auto !bg-transparent">
  <Link
    href={`/product/${product.id}`}
    onClick={() => setSelectedProduct(buildFullProduct(product))}
  >
    <ProductCart product={product} />
  </Link>
</SwiperSlide>
        ))}
      </Swiper>
    </div>




    <div className="flex justify-center mt-[46px] items-center  text-center  ">
      <button className="flex justify-center items-center  bg-[#DB4444] text-white px-4 py-4 rounded border-b-2 w-[234px]  cursor-pointer">
        View All Products
      </button>
    </div>

  </div>
)
}

export default Cart