"use client";
import React, { useEffect, useState } from "react";
import sideicon from "@/icons/sideicon.svg";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";
import { useRef } from "react";
function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const sidetoggle = () => {
    setIsOpen(!isOpen);
  };
const sidebarRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event:any) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);


  return (
    <div className="flex flex-col md:px-0 px-4 ml-4">
      {!isOpen && (
        <button className="xl:hidden mb-4" onClick={sidetoggle}>
          <GiHamburgerMenu className="text-3xl font-light " />
        </button>
      )}

      
      <div className="  xl:block hidden ">
        <ul className="flex flex-col gap-4 font-semibold text-[16px]">
          <li className="flex items-center gap-[51px]">
            Woman Fashion
            <Image src={sideicon} alt="sideicon" />
          </li>
          <li className="flex items-center gap-[71px]">
            Mens Fashion
            <Image src={sideicon} alt="sideicon" />
          </li>
          <li>Electronics</li>
          <li>Home & style</li>
          <li>Medicine</li>
          <li>Sports & outdoor</li>
          <li>Baby & Toys</li>
          <li>Groceries & Pets</li>
          <li>Health & Beauty</li>
        </ul>
      </div>

    
      <div ref={sidebarRef}
  className={`fixed top-0 left-0 h-full z-50 flex justify-start transition-transform duration-500 ease-in-out
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
  `}
>
  <div className="bg-white w-64 h-full p-4 shadow-lg">
    <button onClick={sidetoggle} className="mb-6 font-bold text-xl">
      X
    </button>
    <ul className="flex flex-col gap-4 font-semibold text-[16px]">
      <li className="flex items-center gap-[51px]">
        Woman Fashion
        <Image src={sideicon} alt="sideicon" />
      </li>
      <li className="flex items-center gap-[71px]">
        Mens Fashion
        <Image src={sideicon} alt="sideicon" />
      </li>
      <li>Electronics</li>
      <li>Home & style</li>
      <li>Medicine</li>
      <li>Sports & outdoor</li>
      <li>Baby & Toys</li>
      <li>Groceries & Pets</li>
      <li>Health & Beauty</li>
    </ul>
  </div>
</div>

    </div>
  );
}

export default Sidebar;
