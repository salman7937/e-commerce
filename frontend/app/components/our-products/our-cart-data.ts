 export interface ourProps {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  description:string;
}

 const myNewCart: ourProps[] = [
  {
    id: 1,
    title: "Breed Dry Dog Food",
    image: "/images/cesar.png",
    price: 120,
    oldPrice: 160,
    description: "Ergonomic design with responsive triggers and a high-quality grip for gaming.",

   
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 2,
    title: "CANON EOS DSLR Camera",
    image: "/images/camon.png",
    price: 120,
    oldPrice: 160,
        description: "Ergonomic design with responsive triggers and a high-quality grip for gaming.",
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 3,
    title: "ASUS FHD Gaming laptop",
    image: "/images/gaminglaptop.png",
    price: 120,
    oldPrice: 160,
       description: "Ergonomic design with responsive triggers and a high-quality grip for gaming.",
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 4,
    title: "curology product set",
    image: "/images/curology.png",
    price: 120,
    oldPrice: 160,
        description: "Ergonomic design with responsive triggers and a high-quality grip for gaming.",
    rating: 4.5,
    reviews: (88)
  },
]
export default myNewCart;