"use client";

import Image from "next/image";
import { FaHeart, FaRegEye, FaStar } from "react-icons/fa";
import { useWishlist } from "@/app/Contexts/wishlistcontext";
import { useCart } from "@/app/Contexts/cartcontext";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice: number;
  discount: number;
  rating: number;
  reviews: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { cart, addToCart, removeFromCart } = useCart();

  const isInCart = cart.find((item: any) => item.id === product.id);
  const isInWishlist: Product | undefined = wishlist.find(
    (item: Product) => item.id === product.id
  );

  return (
    <div className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 w-[270px] h-full flex flex-col overflow-hidden group">
      {/* Product Image */}
      <div className="relative bg-neutral-100 w-full h-[220px] flex items-center justify-center p-4">
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded z-20">
            -{product.discount}%
          </div>
        )}

        {/* Wishlist + Eye buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              isInWishlist
                ? removeFromWishlist(product.id)
                : addToWishlist(product);
            }}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md"
          >
            {isInWishlist ? (
              <FaHeart className="text-red-500 text-sm" />
            ) : (
              <FaHeart className="text-gray-400 text-sm" />
            )}
          </button>

          {/* Eye Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Quick view ya modal trigger yahan handle karein agar chahiye
            }}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md"
          >
            <FaRegEye className="text-gray-500 text-sm" />
          </button>
        </div>

        {/* Product Image */}
        <div className="h-[160px] flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-full"
          />
        </div>

        {/* Add to Cart */}
        <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              isInCart ? removeFromCart(product.id) : addToCart(product);
            }}
            className="w-full bg-black text-white text-sm font-medium py-2 hover:bg-gray-800 transition-colors"
          >
            {isInCart ? "Remove From Cart" : "Add To Cart"}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col gap-2 bg-white">
        <h3 className="text-base font-medium text-gray-900 line-clamp-2 min-h-[48px]">
          {product.title}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-red-600 font-semibold text-base">
            ${product.price}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-gray-400 line-through text-base">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={`text-sm ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-gray-500 text-sm">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}
