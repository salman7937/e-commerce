'use client'
import React from 'react'
import african from '@/public/images/two african.png'
import Image from 'next/image'
import tomb from "@/public/images/tomb cruise.png"
import { BsInstagram, BsLinkedin, BsTwitter } from 'react-icons/bs'
import Emma from '@/public/images/Emma watson.png'
import will from '@/public/images/will smith.png'
import services from "@/app/images/Services.png"
import contact from "@/app/images/Services headphone.png"
import Gurantee from "@/app/images/check.png"
import { HiChartBar, HiShoppingCart, HiStar, HiUserGroup } from 'react-icons/hi'

const statsData = [
  {
    stat: "10.5k",
    description: "Sellers active on our site",
    icon: HiUserGroup,
  },
  {
    stat: "33k",
    description: "Monthly products sale",
    icon: HiShoppingCart,
  },
  {
    stat: "45k",
    description: "customer active in our site",
    icon: HiStar,
  },
  {
    stat: "65k",
    description: "Anual gross sale in our site",
    icon: HiChartBar,
  },
];

function About() {
  return (
    <div>
      <div className="text-sm mx-auto text-gray-600 mb-6 px-4 sm:px-10 lg:pl-[55px] mt-[80px]">
        <span>Home</span>
        <span className="mx-2">/</span>
        <span className='text-black'>About</span>
      </div>

      <div className='flex flex-col lg:flex-row px-4 sm:px-10 lg:pl-[55px] py-10 justify-between items-center gap-10'>
        <div className='flex flex-col gap-5 text-center lg:text-left'>
          <h1 className='text-[36px] sm:text-[48px] lg:text-[54px] font-semibold'>Our Story</h1>
          <p className='text-[16px]'>
            Launced in 2015, Exclusive is South Asia’s premier online shopping <br />
            makterplace with an active presense in Bangladesh. Supported <br />
            by wide range of tailored marketing, data and service solutions <br />
            Exclusive has 10,500 sallers and 300 brands and serves 3 <br />
            millioons customers across the region.<br /><br />
            Exclusive has more than 1 Million products to offer, growing at a <br />
            very fast. Exclusive offers a diverse assotment in categories <br />
            ranging from consumer.
          </p>
        </div>
        <div className="w-full max-w-[705px]">
          <Image src={african} alt="african" className='w-full' />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 px-4 sm:px-10 lg:pl-[55px] pb-20">
        {statsData.map((item, idx) => (
          <div
            key={idx}
            className="
              w-full max-w-[220px] border border-gray-200 p-8 text-center rounded-md shadow
              transition-colors duration-300 hover:bg-[#DB4444]
              group
            "
          >
            <div
              className="
                mx-auto flex items-center justify-center w-12 h-12 rounded-full
                bg-gray-200 text-black group-hover:bg-white
              "
            >
              <item.icon className="h-6 w-6 text-black group-hover:text-[#DB4444]" />
            </div>
            <h2 className="text-2xl font-semibold mt-3 text-black group-hover:text-white">
              {item.stat}
            </h2>
            <p className="text-black text-sm mt-1 group-hover:text-white">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className='flex flex-col sm:flex-row flex-wrap px-4 sm:px-10 lg:pl-[55px] pt-10 gap-10 pb-20 justify-center'>
        {[
          { name: 'Tomb Cruise', title: 'Founder & Chairman', img: tomb },
          { name: 'Emma Watson', title: 'Managing & Director', img: Emma },
          { name: 'Will Smith', title: 'Product Designer', img: will }
        ].map((member, idx) => (
          <div key={idx} className='flex flex-col gap-3 items-center'>
            <Image
              src={member.img}
              alt={member.name}
              className="bg-gray-100 h-[500px] w-[300px] object-cover"
            />
            <h3 className='text-[24px] sm:text-[28px] lg:text-[32px] font-semibold'>{member.name}</h3>
            <h4>{member.title}</h4>
            <div className='flex gap-3'>
              <BsTwitter />
              <BsInstagram />
              <BsLinkedin />
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-col lg:flex-row justify-center items-center gap-[40px] sm:gap-[60px] lg:gap-[88px] mt-[140px] px-4 sm:px-10'>
        <div className='flex flex-col gap-4 items-center text-center'>
          <Image src={services} alt='services' />
          <div>
            <h1 className='text-[20px] font-semibold'>Free And Fast Delivery</h1>
            <p>Free delivery for all orders over $140</p>
          </div>
        </div>
        <div className='flex flex-col gap-4 items-center text-center'>
          <Image src={contact} alt='contact' />
          <div>
            <h1 className='text-[20px] font-semibold'>24/7 Customer Service</h1>
            <p>Friendly 24/7 Customer Support</p>
          </div>
        </div>
        <div className='flex flex-col gap-4 items-center text-center'>
          <Image src={Gurantee} alt='Gurantee' />
          <div>
            <h1 className='text-[20px] font-semibold'>Money Back Guarantee</h1>
            <p>We return money within 30 days</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
