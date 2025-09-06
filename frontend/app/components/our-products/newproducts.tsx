"use client";
import Image from "next/image";
import { FaHeart, FaRegEye, FaStar } from "react-icons/fa";
import { useWishlist } from "@/app/Contexts/wishlistcontext";
import { useCart } from "@/app/Contexts/cartcontext";
import { newProps } from "./new-products-data";
import { useState } from "react";

interface newCartProps {
  best: newProps;
}

function NewCart({ best }: newCartProps) {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { cart, addToCart, removeFromCart } = useCart();
  const [selectedColor, setSelectedColor] = useState<string | null>(best.colors?.[0] || null);
  const isInCart = cart.find((item: newProps) => item.id === best.id);
  const isInWishlist = wishlist.find((item: newProps) => item.id === best.id);

  return (
    <div className="flex md:flex-row items-center flex-col">
      <div className="relative p-4 rounded group bg-gray-100 flex flex-col items-center w-[270px] h-[400px]">



        {best?.isNew ? (
          <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded">
            NEW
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
              <FaHeart className="text-red-500 cursor-pointer w-6 h-6" />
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

        {/* Product Image */}
        <div className="w-full h-[180px] flex items-center justify-center overflow-hidden">
          <Image
            src={best.image}
            alt={best.title}
            className="object-contain"
            width={160}
            height={160}
          />
        </div>


        <button
           onClick={(e) => {
              e.preventDefault();
              e.stopPropagation()
            isInCart
              ? removeFromCart(best.id)
              : addToCart(best)
           }}
          className="bg-black text-white text-sm py-2 w-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          {isInCart ? "Remove from Cart" : "Add To Cart"}
        </button>

<div className="flex flex-col justify-baseline">


        <h3 className="text-sm font-medium mt-3 text-center">{best.title}</h3>
<div className="flex gap-1">

        <div className="flex items-center justify-center gap-2 mt-1 flex-wrap">

          <span className="text-red-600 font-bold text-lg">${best.price}</span>

        </div>


        <div className="flex items-center justify-center gap-1 mt-1">
          {[...Array(4)].map((_, i) => (
            <FaStar key={i} className="text-yellow-400 text-sm" />
          ))}
          <span className="text-sm text-gray-500 ml-1">({best.reviews})</span>
        </div>
        </div>
        </div>
        {best.colors && best.colors.length > 0 && (
          <div className="flex gap-2 mt-2  ">
            {best.colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-5 h-5 rounded-full border-2 border-gray-300 ${selectedColor === color ? "ring-2 ring-black" : ""
                  }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default NewCart;
