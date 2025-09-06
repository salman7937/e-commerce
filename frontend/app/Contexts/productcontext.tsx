"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

// Step 1: Define Product type
interface Product {
  id: number;
  title: string;
  price: number;
  description?: string;
  images: string[];
  rating: string;
  reviews: string;
  stockStatus: string;
  colors: string[];
  sizes: string[];
  image?: string;
  quantity?: number;
}

export interface ProductContextType {
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  checkoutProduct: Product | null;
  setCheckoutProduct: (product: Product | null, fromBuyNow?: boolean) => void;
  isFromBuyNow: boolean;
  resetCheckoutProduct: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider = ({ children }: ProductProviderProps) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutProductState, setCheckoutProductState] = useState<Product | null>(null);
  const [isFromBuyNow, setIsFromBuyNow] = useState<boolean>(false);

  const setCheckoutProduct = (product: Product | null, fromBuyNow = false) => {
    setCheckoutProductState(product);
    setIsFromBuyNow(fromBuyNow);
  };

  const resetCheckoutProduct = () => {
    setCheckoutProductState(null);
    setIsFromBuyNow(false);
  };

  return (
    <ProductContext.Provider
      value={{
        selectedProduct,
        setSelectedProduct,
        checkoutProduct: checkoutProductState,
        setCheckoutProduct,
        isFromBuyNow,
        resetCheckoutProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProduct must be used within ProductProvider");
  return context;
};
