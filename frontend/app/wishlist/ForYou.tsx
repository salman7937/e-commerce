import React from "react";
import Products, { Product } from "./data";

export default function ForYou() {


    return (
        <div className="max-w-screen-xl  p-4">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                 <div className="bg-red-500 rounded-[4px] h-5 w-[10px] sm:h-[40px] sm:w-[20px]"></div>
                <h2 className="text-lg font-semibold">Just For You</h2>
                </div>
                <button className="text-sm border px-8 py-2 rounded hover:bg-gray-100">See All</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Products.map((product: Product) => (
                    <div key={product.id} className="bg-white rounded shadow p-3 relative">
                        {product.label && (
                            <div className={`absolute top-2 left-2 text-white text-xs font-bold px-2 py-0.5 rounded ${product.label === "NEW" ? "bg-green-500" : "bg-red-500"}`}>
                                {product.label}
                            </div>
                        )}
                        <img src={product.image} alt={product.title} className="w-full h-40 object-contain mb-2" />
                        <h3 className="text-sm font-medium mb-1">{product.title}</h3>
                        <p className="text-red-500 font-semibold">
                            ${product.price}
                            {product.oldPrice && (
                                <span className="line-through text-gray-400 text-sm ml-2">${product.oldPrice}</span>
                            )}
                        </p>
                        <div className="flex items-center text-yellow-400 text-sm mt-1">
                            {"★".repeat(product.rating)} ({product.reviews})
                        </div>
                        <button className="w-full bg-black text-white py-1 mt-2 text-sm rounded">
                            Add To Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
