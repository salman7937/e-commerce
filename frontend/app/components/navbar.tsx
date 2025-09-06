"use client";
import addlist from "@/icons/addcart.svg";
import Wishlist from "@/icons/wishlist.svg";
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { CgProfile } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { FaBan, FaBoxOpen, FaSignOutAlt, FaStar, FaUserEdit } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useWishlist } from "@/app/Contexts/wishlistcontext";
import { useCart } from "@/app/Contexts/cartcontext";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../Contexts/Authcontext";
function Navbar() {
  const { wishlist } = useWishlist();
  const router = useRouter();
  const { cart } = useCart();
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isLoggedIn,logout } = useAuth();
  const [issidebaropen, setsidebaropen] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const sidetoggle = () => {
    setsidebaropen(!issidebaropen);
  };
console.log(isLoggedIn,'isLoggedIn');

  useEffect(() => {
    function handleClickOutside(event: any) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen,isLoggedIn]);

  return (
    <div className='flex justify-between items-center min-h-[38px] border-b md:pb-4 pt-4 md:px-0 px-4 border-gray-200 gap-5'>
      <div className='flex flex-1 items-center max-w-[675px] justify-between'>
        <h3 className='font-bold text-[24px] ml-3'>Exclusive</h3>
        <ul className='hidden md:flex items-center gap-6 xl:gap-12'>
          <li className={`font-semibold transition-all duration-300 ${pathname === "/" ? "border-b-2 border-black" : "hover:underline hover:underline-offset-4"}`}>
            <Link href="/">Home</Link>
          </li>
          <li className={`font-semibold transition-all duration-300 ${pathname === "/Contacts" ? "border-b-2 border-black" : "hover:underline hover:underline-offset-4"}`}>
            <Link href="/Contacts">Contact</Link>
          </li>
          <li className={`font-semibold transition-all duration-300 ${pathname === "/About" ? "border-b-2 border-black" : "hover:underline hover:underline-offset-4"}`}>
            <Link href="/About">About</Link>
          </li>
          {!isLoggedIn && (
            <li className={`font-semibold transition-all duration-300 ${pathname === "/signup" ? "border-b-2 border-black" : "hover:underline hover:underline-offset-4"}`}>
              <Link href="/signup">Signup</Link>
            </li>
          )}
        </ul>
      </div>

      <div className='flex items-center gap-[16px]'>
        <div className='bg-[#F5F5F5] hidden md:flex items-center py-[7px] pl-5 pr-3 gap-[38px]'>
          <input type="text" placeholder='what are you looking for?' className='outline-0 focus:outline-0' />
          <CiSearch />
        </div>

        <div className="relative">
          <Link href={"/wishlist"}>
            <Image className='md:block' src={Wishlist} alt="Wishlist" width={32} height={32} />
          </Link>
          {wishlist.length > 0 && (
            <span className="absolute -top-0 -right-0 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              {wishlist.length}
            </span>
          )}
        </div>

        <div className="relative">
          <Link href={"/Cart"}>
            <Image className='md:block' src={addlist} alt="Cart" width={32} height={32} />
          </Link>
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
        </div>

        <div className="relative" ref={dropdownRef}>
          {isLoggedIn && (
            <>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 rounded-full hover:bg-gray-200"
              >
                <CgProfile className="text-2xl text-orange-600 cursor-pointer" />
              </button>

              {isDropdownOpen && (
                <div className="w-64 bg-gradient-to-br from-black/70 to-black/10 backdrop-blur-sm border border-purple-500 rounded-md p-4 absolute right-0 top-full mt-2 shadow-lg z-50">
                  <ul className="text-sm text-white">
                    <Link href="/Account">
                      <li className="px-4 py-2 hover:bg-gray-300 flex items-center gap-2 cursor-pointer">
                        <FaUserEdit /> Manage My Account
                      </li>
                    </Link>
                    <li className="px-4 py-2 hover:bg-gray-300 flex items-center gap-2 cursor-pointer">
                      <FaBoxOpen /> My Orders
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-300 flex items-center gap-2 cursor-pointer">
                      <FaBan /> My Cancellations
                    </li>
                    <li className="px-4 py-2 hover:bg-gray-300 flex items-center gap-2 cursor-pointer">
                      <FaStar /> My Reviews
                    </li>
                    <li
                      className="px-4 py-2 hover:bg-red-100 flex items-center gap-2 text-red-500 font-medium cursor-pointer"
                      onClick={logout}>
                      <FaSignOutAlt /> Logout
                    </li>
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        <button className='md:hidden' onClick={sidetoggle}>
          <GiHamburgerMenu className='text-3xl font-light' />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 right-0 z-50 h-full bg-white p-5 shadow-lg md:hidden transform transition-transform duration-500 ease-in-out ${issidebaropen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={sidetoggle} className="mb-6 font-bold text-xl">X</button>
        <ul className="flex flex-col gap-5">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/Contacts">Contact</Link></li>
          <li><Link href="/About">About</Link></li>
          <li><Link href="/signup">Signup</Link></li>
        </ul>
        <div className='flex items-center mt-7 gap-2 border-gray-700 px-2 py-2 bg-[#F5F5F5]'>
          <input type="text" placeholder='what are you looking for?' className='outline-0 focus:outline-0' />
          <CiSearch className='md:hidden text-3xl' />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
