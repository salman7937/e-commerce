"use client";
import { useForm } from "react-hook-form";
import Link from "next/link";

export default function Account() {
    type FormData = {
  FirstName: string;
  lastname:string;
  streetAddress: string;
newpassword: string;
  currentPassword?: string;
  confirmPassword?: string;
  email: string;
 
};
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm <FormData>();

  const onSubmit = (data:any) => {
    console.log("Form Data:", data);
    
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
    <div className="text-xs text-gray-400 mb-2 pl-45 pt-[80px]">Home / <span className="text-black">My Account</span></div>
    <div className="text-right text-sm mb-4">
      Welcome! <span className="text-red-500">Md Rimel</span>
    </div>
    <div className="flex flex-col md:flex-row max-w-6xl mx-auto  bg-white rounded-lg overflow-hidden py-4">
      
      <div className="w-full md:w-1/4 p-6   ">
        <div className="text-sm font-medium text-gray-800 mb-4">Manage My Account</div>
        <ul className="text-sm text-gray-500 space-y-2">
          <li className="text-red-500 font-medium">My Profile</li>
          <li>Address Book</li>
          <li>My Payment Options</li>
        </ul>
        <div className="mt-6 text-sm font-medium text-gray-800 mb-2">My Orders</div>
        <ul className="text-sm text-gray-500 space-y-2">
          <li>My Returns</li>
          <li>My Cancellations</li>
        </ul>
        <Link href="/wishlist">
          <div className="mt-6 text-sm font-medium text-gray-800 mb-2">My Wishlist</div>
        </Link>
      </div>

      
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full md:w-3/4 p-6 sm:p-8 md:p-10 shadow-sm "
      >
        <h2 className="text-red-500 text-sm font-semibold mb-6">Edit Your Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <label className="block mb-1 text-gray-700">First Name</label>
            <input
              type="text"
              defaultValue="Md"
              {...register("FirstName", { required: true })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.FirstName && (
              <p className="text-red-500 text-xs mt-1">First name is required</p>
            )}
          </div>
          <div>
            <label className="block mb-1 text-gray-700">Last Name</label>
            <input
              type="text"
              defaultValue="Rimel"
              {...register("lastname", { required: true })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.lastname && (
              <p className="text-red-500 text-xs mt-1">Last name is required</p>
            )}
          </div>
          <div>
            <label className="block mb-1 text-gray-700">Email</label>
            <input
              type="email"
              defaultValue="rimel111@gmail.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email format",
                },
              })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block mb-1 text-gray-700">Address</label>
            <input
              type="text"
              defaultValue="Kingston, 5236, United State"
              {...register("streetAddress", { required: true })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.streetAddress && (
              <p className="text-red-500 text-xs mt-1">Address is required</p>
            )}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-sm font-medium text-gray-700 mb-3">Password Changes</p>
          <div className="space-y-4 text-sm">
            <input
              type="password"
              placeholder="Current Password"
              {...register("currentPassword")}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            <input
              type="password"
              placeholder="New Password"
              {...register("newpassword", {
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.newpassword && (
              <p className="text-red-500 text-xs">{errors.newpassword.message}</p>
            )}
            <input
              type="password"
              placeholder="Confirm New Password"
              {...register("confirmPassword", {
                validate: (value) =>
                  value === watch("newpassword") || "Passwords do not match",
              })}
              className="w-full rounded-md px-3 py-2 bg-gray-100 outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end mt-8 space-x-4 text-sm">
          <button type="button" className="text-gray-600">
            Cancel
          </button>
          <button
            type="submit"
            className="bg-[#DB4444] text-white px-6 py-2 rounded-md hover:bg-red-600"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  </div>
  );
}
