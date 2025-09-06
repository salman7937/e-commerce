export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  label?: string;
  rating: number;
  reviews: number;
}       

const Products : Product[] = [
  {
    id: 1,
    title: "ASUS FHD Gaming Laptop",
    price: 860,
    oldPrice: 1160,
    image: "/images/gaminglaptop.png",
    label: "-35%",
    rating: 5,
    reviews: 65,
  },
  {
    id: 2,
    title: "IPS LCD Gaming Monitor",
    price: 1160,
    image: "/images/lcd.png",
    rating: 5,
    reviews: 65,
  },
  {
    id: 3,
    title: "HAVIT HV-G92 Gamepad",
    price: 560,
    image: "/images/gamepad.png",
    label: "NEW",
    rating: 5,
    reviews: 65,
  },
  {
    id: 4,
    title: "AK-900 Wired Keyboard",
    price: 200,
    image: "/images/keyboard.png",
    rating: 5,
    reviews: 65,
  },
];

export default Products;
