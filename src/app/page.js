"use client"

import React, { useEffect, useState } from "react"
import Banner from "../components/Banner"
import Products from "../components/Products"

export default function Home() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Cozy Room in Downtown",
      description: "Spacious, well-lit room near metro station",
      price: 15000,
      originalPrice: 18000,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=500&auto=format&fit=crop",
      discount: 17,
      rating: 4.5,
      reviews: 24,
    },
    {
      id: 2,
      name: "Modern Office Chair",
      description: "Ergonomic chair perfect for home office setup",
      price: 2500,
      originalPrice: 3500,
      image: "https://images.unsplash.com/photo-1535221228215-08ea9a0fb330?q=80&w=500&auto=format&fit=crop",
      discount: 29,
      rating: 4.8,
      reviews: 45,
    },
    {
      id: 3,
      name: "Festive Saree Collection",
      description: "Traditional silk sarees perfect for celebrations",
      price: 1200,
      originalPrice: 2000,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=500&auto=format&fit=crop",
      discount: 40,
      rating: 4.7,
      reviews: 32,
    },
    {
      id: 4,
      name: "Portable Air Cooler",
      description: "Energy-efficient portable cooler for summers",
      price: 3500,
      originalPrice: 5000,
      image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=500&auto=format&fit=crop",
      discount: 30,
      rating: 4.6,
      reviews: 18,
    },
    {
      id: 5,
      name: "Designer Jewelry Set",
      description: "Beautiful artificial jewelry for parties",
      price: 800,
      originalPrice: 1500,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=500&auto=format&fit=crop",
      discount: 47,
      rating: 4.4,
      reviews: 28,
    },
    {
      id: 6,
      name: "Wooden Dining Table",
      description: "Premium wooden table for 6 people",
      price: 8000,
      originalPrice: 12000,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500&auto=format&fit=crop",
      discount: 33,
      rating: 4.9,
      reviews: 42,
    },
    {
      id: 7,
      name: "Party Dress",
      description: "Stunning western wear for special occasions",
      price: 1500,
      originalPrice: 2500,
      image: "https://images.unsplash.com/photo-1595777707802-18b6ecb23cb7?q=80&w=500&auto=format&fit=crop",
      discount: 40,
      rating: 4.5,
      reviews: 35,
    },
    {
      id: 8,
      name: "Luxury Bedding Set",
      description: "Premium cotton bedsheet with pillows",
      price: 2000,
      originalPrice: 3500,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=500&auto=format&fit=crop",
      discount: 43,
      rating: 4.8,
      reviews: 51,
    },
  ])

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Banner />
      </div>
      
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Products products={products} />
        </div>
      </div>
    </div>
  )
}
