'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const slides = [
  {
    title: "FRESCOES & LANDSCAPES",
    desc: "An Elegant Celebration Framed By Historic Architecture, Frescoed Walls And The Venetian Landscape.",
    location: "San Clemente Palace, Venice",
    img: "/images/home/work/work1.png"
  },
  {
    title: "VILLA DEL BALBIANELLO",
    desc: "A Majestic Wedding Overlooking Lake Como with Breathtaking Gardens.",
    location: "Lake Como, Italy",
    img: "/images/home/work/work2.png" 
  },
  {
    title: "RAJASTHANI ROYALTY",
    desc: "An Opulent Affair Amidst the Grandeur of Ancient Palaces.",
    location: "Umaid Bhawan Palace, Jodhpur",
    img: "/images/home/work/work1.png"
  },
  {
    title: "FRENCH CHÂTEAU",
    desc: "A Timeless Romance in the Heart of the French Countryside.",
    location: "Château de Vaux-le-Vicomte, France",
    img: "/images/home/work/work2.png"
  }
];

const WorkSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="w-screen h-screen relative overflow-hidden ">
      {/* Background Images Slider */}
      <div 
        className="absolute top-0 left-0 h-full w-full flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}vw)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-screen h-full shrink-0 relative">
            <Image 
              src={slide.img} 
              alt={slide.title} 
              fill 
              className="object-cover  brightness-30 blur-xs" 
            />
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full container flex flex-col justify-center space-y-10 items-center text-white">
        
        {/* Title */}
        <div className="w-full text-center ">
          <h3 data-para-effect className="uppercase leading-none  text-light">
            {slides[currentIndex].title}
          </h3>
        </div>

        {/* Center Content: Desc, Image, Location */}
        <div className="w-full  flex items-center justify-between gap-x-10 relative">
          
          {/* Description (Left) */}
          <div className="hidden md:block w-1/4 ">
            <p className=" text-white">
              {slides[currentIndex].desc}
            </p>
          </div>

          {/* Foreground Images Slider */}
          <div className="w-full md:w-1/2 aspect-4/3 md:aspect-[4/3] relative overflow-hidden ">
            <div 
              className="absolute top-0 left-0 h-full w-full flex transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="w-full h-full shrink-0 relative overflow-hidden">
                  <div 
                    className="w-full h-full relative transition-transform duration-1000 ease-in-out"
                    style={{ transform: `scale(${index === currentIndex ? 1 : index < currentIndex ? 0.5 : 1.2})` }}
                  >
                    <Image 
                      src={slide.img} 
                      alt={slide.title} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Location (Right) */}
          <div className="hidden md:block w-1/4  text-right">
            <p className=" text-white">
              {slides[currentIndex].location}
            </p>
          </div>
          
        </div>

      </div>

      {/* Navigation Bars */}
      <div className="absolute bottom-16 md:bottom-18 right-8 md:right-18 z-20 flex items-end gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-500 rounded-full w-[5px] ${
              currentIndex === index 
                ? 'h-14 bg-[#FDF5E6]' 
                : 'h-8 bg-[#8F8F89] hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default WorkSlider;
