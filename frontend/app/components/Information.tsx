import Image from 'next/image'
import React from 'react'
import services from "@/app/images/Services.png"
import contact from "@/app/images/Services headphone.png"
import Gurantee from "@/app/images/check.png"
function Information() {
    return (

        <div className='flex lg:flex-row flex-col lg:ml-0 ml-10  justify-center gap-[88px] mt-[140px] '>
            <div className='flex flex-col  gap-4 items-center '>
                <div className=''>
                    <Image src={services} alt='services' />
                </div>
                <div className=' text-center lg:text-start'>
                    <h1 className='text-[20px] font-semibold'>Free And Fast Delivery</h1>
                    <p>Free delivery for all orders over $140</p>
                </div>  
            </div>
            <div className='flex flex-col  gap-4 items-center'>
                <div className=''>
                    <Image src={contact} alt='services' />
                </div>
                <div className='text-center lg:text-start'>
                    <h1 className='text-[20px] font-semibold'>24/7 Customer Service</h1>
                    <p>Friendly 24/7 Customer Support</p>
                </div>
            </div>
            <div className='flex flex-col  gap-4 items-center'>
                <div className=''>
                    <Image src={Gurantee} alt='services' />
                </div>
                <div className='text-center lg:text-start '>
                    <h1 className='text-[20px] font-semibold'>Money Back Gurantee</h1>
                    <p>we return money within 30 days</p>
                </div>
            </div>
            
        </div>
    )
}

export default Information