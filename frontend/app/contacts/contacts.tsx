import React from 'react'

function Contacts() {
  return (
    <div className="px-4 md:px-16 py-8">
     
      <div className="text-sm text-gray-600 mb-6">
        <span>Home</span>
        <span className="mx-2">/</span>
        <span className='text-black'>Contact</span>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 mt-[161px]">
     
        <div className="w-full md:w-1/3 bg-white border border-gray-200 shadow-sm rounded p-6 flex flex-col gap-4">
         
          <div className="flex items-center gap-3">
            <svg width="42" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g filter="url(#filter0_d_210_4438)">
                <rect x="4" width="40" height="40" rx="20" fill="#DB4444" />
                <path d="M22.5542 14.24L19.1712 10.335C18.7812 9.885 18.0662 9.887 17.6132 10.341L14.8312 13.128C14.0032 13.957 13.7662 15.188 14.2452 16.175C17.1069 22.1 21.8853 26.8851 27.8062 29.755C28.7922 30.234 30.0222 29.997 30.8502 29.168L33.6582 26.355C34.1132 25.9 34.1142 25.181 33.6602 24.791L29.7402 21.426C29.3302 21.074 28.6932 21.12 28.2822 21.532L26.9182 22.898C26.8484 22.9712 26.7565 23.0194 26.6566 23.0353C26.5567 23.0512 26.4543 23.0339 26.3652 22.986C24.1357 21.7021 22.2862 19.8502 21.0052 17.619C20.9573 17.5298 20.9399 17.4272 20.9558 17.3272C20.9717 17.2271 21.02 17.135 21.0932 17.065L22.4532 15.704C22.8652 15.29 22.9102 14.65 22.5542 14.239V14.24Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
              <defs>
                <filter id="filter0_d_210_4438" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                  <feOffset dy="4" />
                  <feGaussianBlur stdDeviation="2" />
                  <feComposite in2="hardAlpha" operator="out" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_210_4438" />
                  <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_210_4438" result="shape" />
                </filter>
              </defs>
            </svg>
            <h3 className="text-[16px] font-semibold">Call To Us</h3>
          </div>
          <p>We are available 24/7, 7 days a week.</p>
          <h5 className="font-medium">Phone: +88011611112222</h5>

          <hr className="my-2 border-gray-300" />

         
          <div className="flex items-center gap-3 mt-2">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="20" fill="#DB4444" />
              <path d="M10 13L20 20L30 13M10 27H30V13H10V27Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3 className="text-[16px] font-semibold">Write To Us</h3>
          </div>
          <p>Fill out our form and we will contact you within 24 hours.</p>
          <p>Emails: customer@exlusive.com</p>
          <p>Emails: support@exlusive.com</p>
        </div>

        
        <div className="w-full md:w-2/3 bg-white border border-gray-200 shadow-sm rounded p-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Your Name *"
              className="bg-gray-100 px-3 py-3 w-full sm:w-1/3 rounded"
            />
            <input
              type="text"
              placeholder="Your Email *"
              className="bg-gray-100 px-3 py-3 w-full sm:w-1/3 rounded"
            />
            <input
              type="text"
              placeholder="Your Phone *"
              className="bg-gray-100 px-3 py-3 w-full sm:w-1/3 rounded"
            />
          </div>
          <textarea
            placeholder="Your Message"
            className="w-full h-[200px] bg-gray-100 p-3 resize-none rounded"
          />
          <div className="flex justify-end">
            <button className="w-full sm:w-[176px] bg-[#DB4444] text-white px-4 py-3 rounded">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contacts