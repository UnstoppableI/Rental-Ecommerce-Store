"use client"

import React, { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [autoPlay, setAutoPlay] = useState(true)

    const data = [
        {
            image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1170&auto=format&fit=crop",
            title: "Rooms On Rent",
            subtitle: "Discover affordable rooms near your workplace",
            cta: "Explore"
        },
        {
            image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1170&auto=format&fit=crop",
            title: "Furniture Rental",
            subtitle: "Quality furniture for your home or office",
            cta: "Browse"
        },
        {
            image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1170&auto=format&fit=crop",
            title: "Fashion & Dresses",
            subtitle: "Trendy outfits for every occasion",
            cta: "Shop"
        },
        {
            image: "https://images.unsplash.com/photo-1607706989306-640d6ff68992?q=80&w=1170&auto=format&fit=crop",
            title: "Electronics & More",
            subtitle: "Latest gadgets and appliances",
            cta: "View"
        },
    ]

    useEffect(() => {
        if (!autoPlay) return
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % data.length)
        }, 5000)
        return () => clearInterval(timer)
    }, [autoPlay, data.length])

    const prevSlide = () => {
        setAutoPlay(false)
        setCurrentSlide((prev) => (prev - 1 + data.length) % data.length)
    }

    const nextSlide = () => {
        setAutoPlay(false)
        setCurrentSlide((prev) => (prev + 1) % data.length)
    }

    return (
        <div 
            className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-lg shadow-lg"
            onMouseEnter={() => setAutoPlay(false)}
            onMouseLeave={() => setAutoPlay(true)}
        >
            <div className="flex transition-transform duration-500 ease-out h-full" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {data.map((slide, index) => (
                    <div key={index} className="relative w-full h-full flex-shrink-0">
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                            <div className="text-center text-white">
                                <h2 className="text-3xl md:text-5xl font-bold mb-2">{slide.title}</h2>
                                <p className="text-lg md:text-xl mb-6">{slide.subtitle}</p>
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                                    {slide.cta}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Buttons */}
            <button 
                onClick={prevSlide} 
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition-all"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-6 h-6 text-black" />
            </button>
            <button 
                onClick={nextSlide} 
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white bg-opacity-50 hover:bg-opacity-75 p-2 rounded-full transition-all"
                aria-label="Next slide"
            >
                <ChevronRight className="w-6 h-6 text-black" />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
                {data.map((_, index) => (
                    <button 
                        key={index} 
                        onClick={() => {
                            setAutoPlay(false)
                            setCurrentSlide(index)
                        }} 
                        className={`h-2 rounded-full transition-all ${
                            currentSlide === index ? "bg-white w-8" : "bg-white bg-opacity-50 w-2"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}

export default Banner
