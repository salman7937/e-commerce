"use client";
import { useCart } from "@/app/Contexts/cartcontext";
import { useProduct } from "@/app/Contexts/productcontext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { resetCheckoutProduct } = useProduct();
  const router = useRouter();

  const subtotal = cart.reduce(
    (sum: any, item: any) => sum + item.price * item.quantity,
    0
  );

  const handleProceedToCheckout = () => {
    resetCheckoutProduct(); // 🧹 Clear Buy Now data
    router.push("/Checkout"); // Navigate to checkout
  };

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-8">
      <div className="text-sm text-gray-600 mb-6 mt-[80px]">
        <span>Home</span>
        <span className="mx-2">/</span>
        <span className="text-black">Cart</span>
      </div>

      <table className="w-full text-left mt-[80px]">
        <thead>
          <tr className="border border-gray-100 shadow">
            <th className="p-2">Product</th>
            <th className="p-2">Price</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item: any) => (
            <tr key={item.id} className="border border-gray-100 shadow mt-4">
              <td className="relative flex items-center gap-4 p-2">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-0 mt-1 bg-white border border-red-500 text-red-500 rounded-full w-5 h-5 flex items-center justify-center text-sm hover:bg-[#DB4444] hover:text-white"
                  title="Remove"
                >
                  ×
                </button>
                <img src={item.image} alt={item.name} className="w-30" />
                <span>{item.name}</span>
              </td>
              <td className="p-2">${item.price}</td>
              <td className="p-2">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, Number(e.target.value))
                  }
                  className="w-16 border border-gray-400 rounded px-1 py-0.5"
                />
              </td>
              <td className="p-2">${item.price * item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-col md:flex-row">
        <div className="flex flex-col gap-13 flex-1">
          <Link href="/">
            <button className="border px-8 py-2">Return To Shop</button>
          </Link>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Coupon Code"
              className="border px-6 py-1"
            />
            <button className="bg-[#DB4444] text-white px-6 py-2">
              Apply Coupon
            </button>
          </div>
        </div>

        <div className="p-8 space-y-4 w-full md:w-80 border mt-20">
          <h3 className="text-lg font-bold">Cart Total</h3>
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

          {/* ✅ Updated Button */}
          <button
            onClick={handleProceedToCheckout}
            className="bg-[#DB4444] px-4 text-white w-full py-2"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
