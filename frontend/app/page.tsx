import Arrival from "./components/Arrival";
import BestProducts from "./components/best-products/best-products";
import Cart from "./components/cart/cart";
import Catagory from "./components/Catagory";
import Hero from "./components/home/hero";
import Information from "./components/Information";
import MusicBanner from "./components/music-banner";
import Products from "./components/our-products/products";


export default function Home() {
  return (
    <div>
      <Hero/>
      <Cart  />
      <Catagory />
      <BestProducts />
      <MusicBanner />
      <Products />
      <Arrival />
      <Information />
      
    </div>
  );
}
