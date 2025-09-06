"use client";
import { useCart } from "@/app/Contexts/cartcontext";
import { useProduct } from "@/app/Contexts/productcontext";
import { useState } from "react";
import { useForm } from "react-hook-form";

type FormData = {
  firstName: string;
  companyName?: string;
  streetAddress: string;
  apartment?: string;
  city: string;
  phone: string;
  email: string;
  saveInfo?: boolean;
};

export default function CheckoutPage() {
  const { cart } = useCart();
  const { checkoutProduct, isFromBuyNow } = useProduct();
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const productsToShow = isFromBuyNow && checkoutProduct ? [checkoutProduct] : cart;

  const subtotal = productsToShow.reduce(
    (sum:any, item:any) => sum + item.price * (item.quantity || 1),
    0
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
    console.log("Ordered Products:", productsToShow);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="text-xs text-gray-400 pl-20 mb-2 pt-[80px] flex gap-2">
        <span>Home</span> / <span>My Account</span> / <span>Product</span> / <span>ViewCart</span> /{" "}
        <span className="text-black">Checkout</span>
      </div>

      <div className="max-w-6xl mx-auto p-4 grid md:grid-cols-2 gap-8">
        {/* Billing Form */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Billing Details</h2>

          <div>
            <label className="block text-sm font-medium text-gray-400">First Name*</label>
            <input type="text" {...register("firstName", { required: "First name is required" })} className="bg-gray-100 w-full px-3 py-2" />
            {errors.firstName && <span className="text-red-500 text-xs">{errors.firstName.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Company Name</label>
            <input type="text" {...register("companyName")} className="bg-gray-100 w-full px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Street Address*</label>
            <input type="text" {...register("streetAddress", { required: "Street address is required" })} className="bg-gray-100 w-full px-3 py-2" />
            {errors.streetAddress && <span className="text-red-500 text-xs">{errors.streetAddress.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Apartment, floor, etc. (optional)</label>
            <input type="text" {...register("apartment")} className="bg-gray-100 w-full px-3 py-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Town/City*</label>
            <input type="text" {...register("city", { required: "City is required" })} className="bg-gray-100 w-full px-3 py-2" />
            {errors.city && <span className="text-red-500 text-xs">{errors.city.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Phone Number*</label>
            <input type="text" {...register("phone", { required: "Phone is required" })} className="bg-gray-100 w-full px-3 py-2" />
            {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400">Email Address*</label>
            <input type="email" {...register("email", { required: "Email is required" })} className="bg-gray-100 w-full px-3 py-2" />
            {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("saveInfo")} />
            <label className="text-sm">Save this information for faster check-out next time</label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6 py-14 rounded-md p-4">
          <div className="space-y-2">
            {productsToShow.map((item: any) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image || item.images?.[0] || "/placeholder.png"}
                    alt={item.title}
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity || 1}</p>
                  </div>
                </div>
                <span>${item.price * (item.quantity || 1)}</span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="pt-4 space-y-1">
            <div className="flex justify-between border-b border-b-gray-300">
              <span>Subtotal:</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between border-b border-b-gray-300">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span>${subtotal}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-2 gap-3">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={paymentMethod === "bank"}
                onChange={() => setPaymentMethod("bank")}
              />
              <span>Bank</span>
              <div className="flex gap-2 mt-2">
                <img src="/Jazz Cash.png" alt="Jazz Cash" className="h-6" />
                <img src="/MCB.png" alt="MCB" className="h-6" />
                <img src="/HBL.png" alt="HBL" className="h-6" />
              </div>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              <span>Cash on delivery</span>
            </label>
          </div>

          {/* Coupon */}
          <div className="flex gap-2 mt-4">
            <input
              type="text"
              placeholder="Coupon Code"
              className="border border-gray-400 px-2 rounded py-2 w-full"
            />
            <button type="button" className="bg-[#DB4444] text-white px-4 py-2 rounded">
              Apply
            </button>
          </div>

          {/* Place Order */}
          <button type="submit" className="w-full bg-[#DB4444] text-white px-4 py-3 rounded mt-4 font-semibold">
            Place Order
          </button>
        </div>
      </div>
    </form>
  );
}
