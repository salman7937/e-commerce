 export interface newProps {
  id: number;
  title: string;
  image: string;
  price: number;
  
   isNew?: boolean;
  
  reviews: number;
   colors?: string[];
}

 const myNewCart2: newProps[] = [
  {
    id: 5,
    title: "kids Electric Car",
    image: "/images/car.png",
    price: 120,
   
    
    reviews: 88,
     isNew: true,
     colors: ["red", "#DB4444"]
  },
  {
    id: 6,
    title: "Gucci duffle bag",
    image: "/images/shoes.png",
    price: 120,
    
    
    reviews: 88,
     isNew: true,
     colors: ["mango", "#DB4444"]
  },
  {
    id: 7,
    title: "Jr.Zoom Soccer cleats",
    image: "/images/usb gamepad.png",
    price: 120,
  
    colors: ["black", "#DB4444"], 
    
    reviews: 88
  },
  {
    id: 8,
    title: "GP11 Shooter USB Gamepad",
    image: "/images/gifted jacket.png",
    price: 120,
  
   
    reviews: 88,
      colors: ["black", "#DB4444"],
  }
];

export default myNewCart2;