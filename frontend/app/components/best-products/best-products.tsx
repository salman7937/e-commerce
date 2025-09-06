"use client"
import BestCart from "@/app/components/best-products/cart-data"
import ProductNav from './product-nav'
import BestProductCart from "./best-product-cart"
import { useProduct } from "@/app/Contexts/productcontext";
import Link from "next/link";
function BestProducts() {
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
const { setSelectedProduct } = useProduct();
  return (
    <div className='flex items-center flex-col'>
      <div className='mt-[70px] w-full'>
        <ProductNav />
      </div>
      <div className='mt-[60px]   gap-[30px] cursor-pointer grid sm:grid-col-1 lg:flex'>
    {BestCart.map((best) => (
      <Link
        key={best.id}
        href={`/product/${best.id}`}
        onClick={() => setSelectedProduct(buildFullProduct(best))}
      >
        <BestProductCart key={best.id} best={best} />
      </Link>
    ))}
      </div>

    </div>
  )
}

export default BestProducts