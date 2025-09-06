 export interface bestProps {
  id: number;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
}

const BestCart:bestProps[] = [
  {
    id: 1,
    title: "The north cort",
    image: "/images/shirt.png",
    price: 120,
    oldPrice: 160,
   
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 2,
    title: "Gucci duffle bag",
    image: "/images/Guccibag.png",
    price: 120,
    oldPrice: 160,
    
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 3,
    title: "RGB liquid CPU cooler",
    image: "/images/smallcpu.png",
    price: 120,
    oldPrice: 160,
   
    rating: 4.5,
    reviews: (88)
  },
  {
    id: 4,
    title: "Small bookself",
    image: "/images/smallbook.png",
    price: 120,
    oldPrice: 160,
    
    rating: 4.5,
    reviews: (88)
  },
]
export default BestCart;