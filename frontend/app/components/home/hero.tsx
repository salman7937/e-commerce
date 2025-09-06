import BannerSlider from './banner-slider'
import Sidebar from './sidebar'

function Hero() {
  return (
    <div className="flex flex-col lg:flex-row mt-3 md:mt-[40px] ">
      <div className="w-[243px] md:border-r  border-gray-500 pr-4  ">
        <Sidebar />
      </div>
      <div className=" flex-1">
        <BannerSlider />
      </div>
    </div>

  )
}

export default Hero