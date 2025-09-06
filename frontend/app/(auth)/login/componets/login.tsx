"use client"
import loginimage from "@/app/(auth)/Images/phone.png";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useAuth } from "../../../Contexts/Authcontext";
import { toast } from 'react-toastify';
import { setCookie } from 'cookies-next'; // Import cookies-next library

const schema = z.object({
  name: z.string()
    .nonempty("name must be add")
    .min(4, "Minimum 4 characters is requrid"),
  email: z
    .string()
    .nonempty("Email must be Add")
    .email("Please enter the correct email"),

  password: z
    .string()
    .nonempty("password must be Add")
    .min(6, "Password must be 6 characters")
    .regex(
      /^(?=.*[!@#$%^&*])/,
      "Password mein kam az kam 1 special character hona zaroori hai"
    )
    .refine(
      (val) => !/^\d+$/.test(val),
      {
        message: "Password sirf numbers nahi ho sakta",
      }
    ),
});

type FormData = z.infer<typeof schema>;

function Login() {
   const router = useRouter();
    const { setIsLoggedIn } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("http://localhost:4000/api/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        // Set token in cookies after successful login
        if (result.token) {
          try {
            // Persist in localStorage too (survives refresh)
            localStorage.setItem('authToken', result.token);
          } catch {}
          // Set cookie with 7-day expiration
          setCookie('authToken', result.token, { 
            maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
            path: '/',
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            domain: 'localhost'
          });
        }
        
        toast.success("You are logged successfully!");
        setIsLoggedIn(true);
        setTimeout(() => {
          router.push('/');
        }, 1000);
      } else {
        toast.error(result.message || 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="flex flex-col md:flex-col lg:flex-row justify-between items-center p-4 gap-10">
      <div className="w-full lg:w-[919px] h-auto mt-[50px] flex justify-center">
        <Image src={loginimage} alt="loginimage" className="w-full max-w-md lg:max-w-none" />
      </div>
      <div className="flex flex-col mb-20 lg:mr-25 gap-6 w-full max-w-md">
        <div className="text-3xl lg:text-4xl">Login into Exclusive </div>
        <div>Enter your details below</div>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>

          <div className=''>
            <input
              type="text"
              placeholder="Name"
              className="outline-0 w-full focus:outline-0 border-b border-b-gray-300 py-2"
              {...register("name", { required: "Name is required" })}

            />
            {errors.name && <p className='text-red-500 text-xs'>{errors.name.message}</p>}
          </div>

          <input
            type="text"
            placeholder="Email"
            className="outline-0 focus:outline-0 border-b border-b-gray-300 py-2"
            autoComplete='off'
            {...register("email", { required: "Email is required" })}
          /> 
          {errors.email && <p className='text-red-500 text-xs'>{errors.email.message}</p>}

          <input
            type="password"
            placeholder="Password"
            autoComplete='off'
            className="outline-0 focus:outline-0 border-b border-b-gray-300 py-2"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <p className='text-red-500 text-xs'>{errors.password.message}</p>}

          <div className="flex justify-start items-center gap-10 ">
            <button className="bg-[#DB4444] text-white px-4 py-4 rounded w-[143px] h-[56px] cursor-pointer">
              Login
            </button>
          </div>
        </form>
        <button className='text-red-500 cursor-pointer'>Forget password?</button>
      </div>
    </div>
  );
}

export default Login;