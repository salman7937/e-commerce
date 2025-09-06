import React from 'react'
import { IoSendOutline } from "react-icons/io5";
import { BsQrCode } from 'react-icons/bs';
import googleplay from "@/app/images/googleplay.png"
import appstore from "@/app/images/appstore.png"
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import Image from 'next/image';
function Footer() {
  return (
   <div className="bg-black relative w-full">
      <div className='flex flex-col lg:flex-row lg:flex-nowrap mt-[80px] justify-start items-start px-6 lg:px-[135px] py-10 gap-10 lg:gap-[87px] max-w-[1440px] mx-auto'>

       
        <div className='text-white flex flex-col gap-[24px] w-full lg:w-auto items-center lg:items-start'>
          <h2 className='text-[24px] font-semibold'>Exclusive</h2>
          <h3>Subscribe</h3>
          <p>Get 10% off your first order</p>
          <div className='flex items-center relative'>
            <input type="text" placeholder='Enter your Email'
              className='border border-white px-3 py-3 w-full pr-10 bg-transparent text-white placeholder-white text-sm' />
            <IoSendOutline className='absolute right-3 top-1/2 transform -translate-y-1/2 w-[20px] h-[20px]' />
          </div>
        </div>

        <div className='text-white flex flex-col gap-[16px] w-full lg:w-auto items-center lg:items-start'>
          <h2 className='text-[24px] font-semibold'>Support</h2>
          <p>111 Bijoy sarani, Dhaka,<br /> DH 1515, Bangladesh.</p>
          <p>exclusive@gmail.com</p>
          <p>+88015-88888-9999</p>
        </div>

        <div className='text-white flex flex-col gap-[16px] w-full lg:w-auto items-center lg:items-start'>
          <h2 className='text-[24px] font-semibold'>Account</h2>
          <p>My Account</p>
          <p>Login/Register</p>
          <p>Cart</p>
          <p>Wishlist</p>
          <p>Shop</p>
        </div>

        <div className='text-white flex flex-col gap-[16px] w-full lg:w-auto items-center  lg:items-start'>
          <h2 className='text-[24px] font-semibold'>Quick Link</h2>
          <p>Privacy Policy</p>
          <p>Terms of Use</p>
          <p>FAQ</p>
          <p>Contact</p>
        </div>

        <div className='text-white flex flex-col gap-[16px] w-full lg:w-auto lg:items-start  items-center'>
          <h2 className='text-[24px] font-semibold'>Download App</h2>
          <p>Save $3 with App New User Only</p>
          <div className='flex items-center gap-4'>
            <BsQrCode className='w-[80px] h-[80px]' />
            <div className='flex flex-col gap-2'>
              <Image src={googleplay} alt='googleplay' className='w-[110px] h-auto' />
              <Image src={appstore} alt='appstore' className='w-[110px] h-auto' />
            </div>
          </div>

          <div className='flex gap-4 mt-2'>
            <FaFacebook className='w-5 h-5' />
            <FaTwitter className='w-5 h-5' />
            <FaInstagram className='w-5 h-5' />
            <FaLinkedin className='w-5 h-5' />
          </div>
        </div>

      </div>
    </div>
  )
}
export default Footer
