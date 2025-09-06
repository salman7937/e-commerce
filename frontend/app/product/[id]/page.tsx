'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProduct } from '@/app/Contexts/productcontext';
import { FaHeart, FaStar } from 'react-icons/fa';
import Related from '../Related';
import BestCart from '@/app/components/best-products/cart-data';
import { useWishlist } from "@/app/Contexts/wishlistcontext";

interface Product {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  description?: string;
  images: string[];
  stockStatus: string;
  colors: string[];
  sizes: string[];
  quantity?: number;
}

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { selectedProduct, setCheckoutProduct } = useProduct();
  const product = selectedProduct;
  const router = useRouter();

  const isInWishlist: Product | undefined = product
    ? wishlist.find((item: Product) => item.id === product.id)
    : undefined;

  if (!product || product.id !== id)
    return <div className="p-6">Product not found</div>;

  const handleBuyNow = () => {
    if (!product) return;

    const productWithQuantity = {
      ...product,
      quantity: quantity,
    };

    setCheckoutProduct(productWithQuantity, true); // ✅ Mark as Buy Now
    router.push('/Checkout');
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="text-sm text-gray-500 mb-2">
        Home / Category / <span className="text-black">{product.title}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Images */}
        <div className="md:w-1/2 flex flex-col sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-2 sm:w-20 w-full">
            {product.images.map((image: any, index: any) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-16 h-16 rounded border shrink-0 ${
                  selectedImage === index
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              >
                <img
                  src={image}
                  className="w-full h-full object-cover rounded"
                  alt={`${product.title} - view ${index + 1}`}
                />
              </button>
            ))}
          </div>

          <div className="flex-1">
            <img
              src={product.images[selectedImage]}
              className="w-full h-auto max-h-[400px] object-contain rounded-lg border bg-gray-200 border-gray-200"
              alt={product.title}
            />
          </div>
        </div>

        {/* Details */}
        <div className="md:w-1/2 flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

          <div className="flex items-center mt-3 gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={`text-base ${
                    i < Math.floor(Number(product.rating))
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="text-sm text-gray-600 ml-2">
                ({product.reviews} reviews)
              </span>
            </div>
            <span className="text-sm text-green-600 font-medium">
              {product.stockStatus}
            </span>
          </div>

          <p className="text-2xl font-bold text-red-500 mt-4">
            ${product.price}
          </p>

          <div className="mt-6">
            <h2 className="font-semibold text-lg mb-2">Description:</h2>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.colors && (
            <div className="mt-6 flex gap-2">
              <h3 className="font-medium text-lg mb-2">Colours:</h3>
              <div className="flex gap-2 flex-wrap items-center">
                {product.colors.map((color: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedColor(index)}
                    className={`w-5 h-5 rounded-full border-2 ${
                      selectedColor === index
                        ? 'border-black'
                        : 'border-transparent'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}

          {product.sizes && (
            <div className="mt-4 flex gap-2">
              <h3 className="font-medium text-lg mb-2">Size:</h3>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size: any, index: any) => {
                  let text = size;
                  if (size.toLowerCase() === 'small') text = 'S';
                  else if (size.toLowerCase() === 'medium') text = 'M';
                  else if (size.toLowerCase() === 'large') text = 'L';
                  else if (size.toLowerCase() === 'extra large') text = 'XL';

                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedSize(index)}
                      className={`px-4 py-2 border rounded-md text-sm font-medium ${
                        selectedSize === index
                          ? 'bg-red-500 text-white border-red-500'
                          : 'border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mt-6 flex-wrap">
            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-lg font-medium hover:bg-gray-100"
              >
                –
              </button>
              <div className="px-4 py-2 text-sm font-medium">{quantity}</div>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 bg-red-500 text-white text-lg font-medium hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md font-medium"
            >
              Buy Now
            </button>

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
          </div>

          <div className="border border-gray-300 rounded-md mt-8 divide-y">
            <div className="flex items-start gap-4 p-4">
              <div className="text-2xl">🚚</div>
              <div>
                <h3 className="font-medium text-lg">Free Delivery</h3>
                <p className="text-sm text-black-500 mt-1 border-b-2">
                  Enter your postal code for Delivery Availability.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4">
              <div className="text-2xl">🔁</div>
              <div>
                <h3 className="font-medium text-lg">Return Delivery</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Free 30 Days Delivery Returns.{' '}
                  <span className="font-semibold underline cursor-pointer">
                    Details
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Items */}
      <div className="pt-20">
        <div className="relative mb-4">
          <h2 className="text-[14px] font-semibold text-gray-800 pl-2 border-l-10 border-[#fc4b4b]">
            Related Item
          </h2>
        </div>
        <div className="mt-[60px] gap-[30px] cursor-pointer grid sm:grid-col-1 lg:flex">
          {BestCart.map((best) => (
            <Related key={best.id} best={best} />
          ))}
        </div>
      </div>
    </div>
  );
}
