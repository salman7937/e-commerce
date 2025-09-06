"use client"
import shirt from "@/app/images/shirt.png";
import Image from 'next/image';
import { FaHeart, FaRegEye, FaStar } from 'react-icons/fa';
import { ourProps } from './our-cart-data';
import { useWishlist } from "@/app/Contexts/wishlistcontext";
import { useCart } from "@/app/Contexts/cartcontext";
interface OurCartProps{
  best:ourProps
}
function OurCart({ best }: OurCartProps) {
   const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { cart, addToCart, removeFromCart } = useCart();

  const isInCart = cart.find((item: ourProps) => item.id === best.id);

  const isInWishlist = wishlist.find(
    (item: ourProps) => item.id === best.id
  );
  return (
   <div className="flex md:flex-row items-center flex-col">
  <div className="relative p-4 rounded group bg-gray-100 flex flex-col items-center w-[270px] h-[400px]">

    {best?.discount ? (
      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
        {best?.discount}%
      </span>
    ) : null}

    <div className="absolute top-2 right-2 flex flex-col gap-2">
       <button
           onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()
            isInWishlist
              ? removeFromWishlist(best.id)
              : addToWishlist(best)
           }}
        >
         {isInWishlist ? (
            <FaHeart className="text-red-500 cursor-pointer w-6 h-6 " />
          ) : (
            <FaHeart className="text-gray-400 cursor-pointer" />
          )}
        </button>
      <button onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()}}>
        <FaRegEye className="text-gray-500 bg-white w-6 h-6 p-1 rounded-full" />
      </button>
    </div>

    <div className="w-full h-[180px] flex items-center justify-center overflow-hidden">
      <Image
        src={best.image}
        alt={best?.title}
        className="object-contain"
        width={160}
        height={160}
      />
    </div>
    <button  onClick={(e) => {
              e.preventDefault();
              e.stopPropagation() }} className="bg-black text-white text-sm py-2 w-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      Add To Cart
    </button>
    <h3 className="text-sm font-medium mt-3 text-center">{best?.title}</h3>
    <div className="flex items-center justify-center gap-2 mt-1 flex-wrap">
      <span className="text-red-500 font-bold">{best?.rating}</span>
      <span className="text-green-600 font-bold text-lg">${best?.price}</span>
      <span className="line-through text-gray-400 text-sm">${best?.oldPrice}</span>
    </div>
    <div className="flex items-center justify-center gap-1 mt-1">
      {[...Array(4)].map((_, i) => (
        <FaStar key={i} className="text-yellow-400 text-sm" />
      ))}
      <span className="text-sm text-gray-500 ml-1">({best?.reviews})</span>
    </div>
  </div>
</div>
  );
}

export default OurCart;
