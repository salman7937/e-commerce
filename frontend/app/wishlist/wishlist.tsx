"use client";
import { useWishlist } from "@/app/Contexts/wishlistcontext";
import Link from "next/link";
import { MdDeleteOutline } from "react-icons/md";

export default function WishlistPage() {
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

  const { wishlist, removeFromWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold">Your Wishlist is empty.</h2>
        <Link href="/" className="text-blue-600 underline">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8">
     
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Wishlist ({wishlist.length})</h2>
        <button className="px-6 py-2 text-black border border-gray-200 text-sm rounded ">
          Move All To Bag
        </button>
      </div>

    
      <div className="flex gap-5 ">
        {wishlist.map((product: Product) => (
          <div
            key={product.id}
            className="relative bg-white p-3 rounded w-[278px] flex flex-col shadow-sm hover:shadow-lg transition"
          >
           
            {product.discount > 0 && (
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                -{product.discount}%
              </div>
            )}

            
            <button
              onClick={() => removeFromWishlist(product.id)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              aria-label="Remove"
            >
              <MdDeleteOutline className="text-xl" />
            </button>

           
            <div className="h-[160px] flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="h-full object-contain"
              />
            </div>

          
            <h3 className="text-sm font-semibold mt-3">{product.title}</h3>

           
            <div className="flex items-center gap-2 mt-1">
              <span className="text-red-600 font-bold text-[15px]">
                ${product.price}
              </span>
              <span className="text-gray-400 line-through text-sm">
                ${product.oldPrice}
              </span>
            </div>

            
            <div className="text-yellow-500 text-sm mt-1">
              {"★".repeat(product.rating)}{" "}
              <span className="text-gray-500">({product.reviews})</span>
            </div>

           
            <button className="mt-3 bg-black text-white text-sm font-medium py-2 rounded hover:bg-gray-800 transition">
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            
            
          </div>
          
        </div>
      </div>
    </div>
  );
}
