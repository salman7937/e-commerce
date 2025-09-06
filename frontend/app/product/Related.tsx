"use client";
import Image from 'next/image';
import { bestProps } from './releteddata';
import { FaHeart, FaRegEye, FaStar } from 'react-icons/fa';


import { useWishlist } from "@/app/Contexts/wishlistcontext";
import { useCart } from "@/app/Contexts/cartcontext";
function BestProductCart({ best }: { best: bestProps }) {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
    const { cart, addToCart, removeFromCart } = useCart();
  
    const isInCart = cart.find((item: any) => item.id === best.id);
    const isInWishlist:bestProps  | undefined = wishlist.find(
      (item: bestProps) => item.id === best.id
    );
  return (
    <div>
        
      <div className="relative flex flex-col justify-center w-[270px] h-[322px] px-4 rounded flex-shrink group bg-gray-100">
        <div className="flex flex-col justify-center">
          {best.discount ? (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-1 py-0.5 rounded">
              {best.discount}
            </span>
          ) : null}

          <div className="absolute top-2 right-2 flex flex-col gap-2 max-w-[1170px]">
             <button
          onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()
            isInWishlist
              ? removeFromWishlist(best.id)
              : addToWishlist(best)
          }}
        > {isInWishlist ? (
            <FaHeart className="text-red-500 cursor-pointer w-[20px] h-[25px]" />
          ) : (
            <FaHeart className="text-gray-400 cursor-pointer w-[20px] h-[25px]" />
          )}
          </button>
            <button onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()}}>
              <FaRegEye className="text-gray-500 w-[20px] h-[20px] bg-white" />
            </button>
          </div>

          
          <div className="w-full h-[150px] flex items-center justify-center overflow-hidden">
            <Image
              src={best.image}
              alt={best.title}
              className="object-contain"
              width={160}
              height={120}
            />
          </div>
        </div>

        <button className="bg-black text-white text-sm py-1 w-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity border-b-2 border-b-black"   onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()
          isInCart ? removeFromCart(best.id) : addToCart(best)
        }}>
          Add To Cart
        </button>

        <h3 className="text-sm font-medium">{best.title}</h3>

        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-500 font-bold">{best.rating}</span>
          <span className="text-green-600 font-bold text-lg">${best.price}</span>
          <span className="line-through text-gray-400 text-sm">${best.oldPrice}</span>
        </div>

        <div className="flex items-center gap-1 mt-1">
          {[...Array(4)].map((_, i) => (
            <FaStar key={i} className="text-yellow-400 text-sm" />
          ))}
          <span className="text-sm text-gray-500 ml-1">{best.reviews}</span>
        </div>
      </div>
    </div>
  );
}

export default BestProductCart;
