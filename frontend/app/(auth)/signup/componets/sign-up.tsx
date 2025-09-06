"use client"
import React, { useState } from 'react';
import loginimage from "@/app/(auth)/Images/phone.png";
import Image from 'next/image';
import google from "@/app/(auth)/Images/Icon-Google.png";
import Link from 'next/link';
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

function Signup() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  type FormData = z.infer<typeof schema>
  const schema = z.object({
    name: z.string()
      .nonempty("Name must be Add")
      .min(4, "Minimum 4 characters is required"),
    email: z.string().nonempty("Email must be Add").email("Please enter a valid email"),
    phone: z.string()
      .nonempty("Phone must be Add")
      .min(10, "Phone number must be 10 digits")
      .max(15, "Phone number must be less than 15"),
    password: z.string()
      .nonempty("Password must be Add")
      .min(6, "Password must be 6 characters")
      .regex(/^(?=.*[!@#$%^&*])/, "Password must contain at least 1 special character")
      .refine(val => !/^\d+$/.test(val), { message: "Password cannot be only numbers" }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.otpExpiresAt) {
        sessionStorage.setItem("otpExpiry", result.otpExpiresAt); // ⏳ expiry save
      }

      if (res.ok) {
        toast.success("OTP SENT!");
        sessionStorage.setItem("otpEmail", data.email);
        router.push('/otp-verfication'); 
      } else if (result.redirectTo === "verify") {
        toast.error("Please verify your email first.");
        sessionStorage.setItem("otpEmail", data.email);
        if (result.otpExpiresAt) {
          sessionStorage.setItem("otpExpiry", result.otpExpiresAt);
        }
        router.push('/otp-verfication'); 
      } else {
        toast.error(result.message || "Something went wrong");
        setLoading(false);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Internal server error");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-col lg:flex-row justify-between items-center p-4 gap-10">
      <div className="w-full lg:w-[919px] h-auto mt-[50px] flex justify-center">
        <Image src={loginimage} alt="loginimage" className="w-full max-w-md lg:max-w-none" />
      </div>
      <div className="flex flex-col mb-20 lg:mr-25 gap-6 w-full max-w-md">
        <div className="text-3xl lg:text-4xl">Create an account</div>
        <div>Enter your details below</div>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
          <input type="text" placeholder="Name"
            className="outline-0 border-b border-b-gray-300 py-2"
            {...register("name")} />
          {errors.name && <p>{errors.name.message}</p>}

          <input type="text" placeholder="Email"
            className="outline-0 border-b border-b-gray-300 py-2"
            {...register("email")} />
          {errors.email && <p>{errors.email.message}</p>}

          <input type="text" placeholder="Phone Number"
            className="outline-0 border-b border-b-gray-300 py-2"
            {...register("phone")} />
          {errors.phone && <p>{errors.phone.message}</p>}

          <input type="password" placeholder="Password"
            className="outline-0 border-b border-b-gray-300 py-2"
            {...register("password")} />
          {errors.password && <p>{errors.password.message}</p>}

          <div className="flex justify-center">
            <button type="submit" disabled={loading}
              className={`px-4 py-4 rounded w-full text-white 
              ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#DB4444] hover:bg-red-600"}`}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </div>
        </form>

        <div className="flex justify-center">
          <button onClick={() => signIn("google", { callbackUrl: "/", prompt: "select_account" })}
            className="bg-white text-black px-4 py-4 rounded border border-gray-300 w-full flex items-center justify-center gap-3">
            <Image src={google} alt="google" width={20} height={20} />
            <span>Sign up with Google</span>
          </button>
        </div>

        <p className="text-center text-gray-500">
          Already have an account?{" "}
          <span className="text-black underline cursor-pointer">
            <Link href={"/login"}>Login</Link>
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;
