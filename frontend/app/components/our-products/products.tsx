"use client";
import Link from 'next/link';
import Header from './header';
import myNewCart2 from './new-products-data';
import NewCart from './newproducts';
import myNewCart from './our-cart-data';
import OurCart from './ourcart';
import { useProduct } from "@/app/Contexts/productcontext";

function Products() {
  const { setSelectedProduct } = useProduct();

  const buildFullProduct = (product: any) => {
    return {
      id: product.id,
      title: product.title,
      price: product.price,
      description: product.description || "No description available",
      images: product.images || [product.image || "/placeholder.jpg"],
      rating: product.rating?.toString() || "0",
      reviews: product.reviews?.toString() || "0",
      stockStatus: product.stockStatus || "In Stock",
      colors: product.colors || ["default"],
      sizes: product.sizes || [""],
    };
  };

  return (
    <div>
      <div>
        <Header />
      </div>

    
      <div className='mt-[60px] flex flex-col sm:flex-row justify-center gap-[30px] cursor-pointer'>
        {myNewCart?.map((best) => (
          <div
            key={best.id}
            onClick={() => setSelectedProduct(buildFullProduct(best))}
          >
            <Link href={`/product/${best.id}`}>
              <OurCart best={best} />
            </Link>
          </div>
        ))}
      </div>

     
      <div className='mt-[60px] flex flex-col sm:flex-row justify-center gap-[30px] cursor-pointer'>
        {myNewCart2?.map((best) => (
          <div
            key={best.id}
            onClick={() => setSelectedProduct(buildFullProduct(best))}
          >
            <Link href={`/product/${best.id}`}>
              <NewCart best={best} />
            </Link>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center mt-[46px] items-center text-center">
        <button className="flex justify-center items-center bg-[#DB4444] text-white px-4 py-4 rounded border-b-2 w-[234px] mr-4">
          View All Products
        </button>
      </div>
    </div>
  );
}

export default Products;
