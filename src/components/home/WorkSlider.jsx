'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)

const slides = [
  {
    title: "VILLA DEL BALBIANELLO",
    desc: "A Majestic Wedding Overlooking Lake Como with Breathtaking Gardens.",
    location: "Lake Como, Italy",
    img: "/images/home/work/img1.png"
  },
  {
    title: "FRENCH CHÂTEAU",
    desc: "A Timeless Romance in the Heart of the French Countryside.",
    location: "Château de Vaux-le-Vicomte, France",
    img: "/images/home/work/img2.png"
  },
  {
    title: "RAJASTHANI ROYALTY",
    desc: "An Opulent Affair Amidst the Grandeur of Ancient Palaces.",
    location: "Umaid Bhawan Palace, Jodhpur",
    img: "/images/home/work/img4.jpg"
  },
  {
    title: "FRESCOES & LANDSCAPES",
    desc: "An Elegant Celebration Framed By Historic Architecture, Frescoed Walls And The Venetian Landscape.",
    location: "San Clemente Palace, Venice",
    img: "/images/home/work/img5.jpg"
  },
  {
    title: "MUGHAL GRANDEUR",
    desc: "A Regal Extravaganza Evoking The Golden Age Of Emperors.",
    location: "Taj Falaknuma, Hyderabad",
    img: "/images/home/work/img6.jpg"
  },
  {
    title: "TROPICAL PARADISE",
    desc: "An Intimate Celebration Set Against The Backdrop Of Sun-Kissed Beaches.",
    location: "Maldives",
    img: "/images/home/work/img7.jpg"
  },
  {
    title: "DESERT OASIS",
    desc: "A Magical Night Under The Stars Amidst Endless Dunes.",
    location: "Al Maha, Dubai",
    img: "/images/home/work/img8.jpg"
  },
  {
    title: "RUSTIC VINEYARD",
    desc: "A Charming Outdoor Affair Surrounded By Lush Rolling Hills.",
    location: "Tuscany, Italy",
    img: "/images/home/work/img9.png"
  },
  {
    title: "MODERN MINIMALISM",
    desc: "A Sleek And Sophisticated Gathering In The Heart Of The City.",
    location: "The Shard, London",
    img: "/images/home/work/img10.jpg"
  }
];

const WorkSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const pointerStartX = useRef(0);
  const isDragging = useRef(false);

  const containerRef = useRef(null);
  const imageSliderRef = useRef(null);
  const navBarRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorTextRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const goToSlide = (index) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
    isDragging.current = true;
  };

  const handlePointerUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;

    const deltaX = e.clientX - pointerStartX.current;
    if (deltaX > 50) {
      goToSlide((currentIndex - 1 + slides.length) % slides.length);
    } else if (deltaX < -50) {
      goToSlide((currentIndex + 1) % slides.length);
    }
  };

  const handleContainerClick = (e) => {
    const sliderRect = imageSliderRef.current?.getBoundingClientRect();
    if (!sliderRect) return;

    const x = e.clientX;
    const y = e.clientY;

    if (x >= sliderRect.left && x <= sliderRect.right && y >= sliderRect.top && y <= sliderRect.bottom) {
      return;
    }

    if (cursorRef.current) {
      gsap.fromTo(cursorRef.current, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "back.out(1.7)" });
    }

    if (x < sliderRect.left) {
      goToSlide((currentIndex - 1 + slides.length) % slides.length);
    } else if (x > sliderRect.right) {
      goToSlide((currentIndex + 1) % slides.length);
    }
  };

  useEffect(() => {
    const cursor = cursorRef.current;
    const container = containerRef.current;
    const imageSlider = imageSliderRef.current;
    const textSpan = cursorTextRef.current;

    if (!cursor || !container || !imageSlider || !textSpan) return;

    gsap.set(cursor, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 });

    let currentMode = null;

    const onMouseMove = (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 1, ease: "power3" });

      const sliderRect = imageSlider.getBoundingClientRect();
      const navRect = navBarRef.current?.getBoundingClientRect();
      const x = e.clientX;
      const y = e.clientY;

      let newMode = null;
      if (navRect && x >= navRect.left && x <= navRect.right && y >= navRect.top && y <= navRect.bottom) {
        newMode = null;
      } else if (x >= sliderRect.left && x <= sliderRect.right && y >= sliderRect.top && y <= sliderRect.bottom) {
        newMode = "DRAG";
      } else if (x < sliderRect.left) {
        newMode = "PREV";
      } else if (x > sliderRect.right) {
        newMode = "NEXT";
      }

      if (newMode !== currentMode) {
        const prevMode = currentMode;
        currentMode = newMode;

        if (newMode && !prevMode) {
          gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" });
        } else if (!newMode && prevMode) {
          gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
        }

        if (newMode) {
          gsap.to(textSpan, {
            opacity: 0, duration: 0.15, onComplete: () => {
              textSpan.innerHTML = newMode === "DRAG" ? "&lt; DRAG &gt;" : newMode;
              gsap.to(textSpan, { opacity: 1, duration: 0.15 });
            }
          });
        }
      }
    };

    const onMouseEnter = () => {
      if (currentMode) {
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" });
      }
    };

    const onMouseLeave = () => {
      currentMode = null;
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isMounted]);

  useGSAP(() => {
    if (window.innerWidth < 1020) return
    gsap.fromTo(".work-slider-bg", {
      y: -100
    }, {
      y: 100,
      ease: "none",
      scrollTrigger: {
        trigger: ".work-slider-paren",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    })
  })

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className=" work-slider-paren w-screen h-screen relative overflow-hidden cursor-none"
      style={{ touchAction: 'pan-y' }}
    >
      {/* Background Images Slider */}
      <div className="work-slider-bg absolute  top-0 left-0 w-full h-full">
        <div
          data-blur-effect
          className=" h-full w-full flex transition-transform duration-1000 ease-in-out pointer-events-none"
          style={{ transform: `translateX(-${currentIndex * 100}vw)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-screen h-full shrink-0 relative">
              <Image
                src={slide.img}
                alt={slide.title}
                fill
                className="object-cover brightness-30 blur-xs"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full container flex flex-col justify-center space-y-10 items-center text-white pointer-events-none">

        {/* Title */}
        <div className="w-full text-center">
          <h3 data-para-effect className="uppercase leading-none text-light">
            {slides[currentIndex].title}
          </h3>
        </div>

        {/* Center Content: Desc, Image, Location */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-x-10 relative">

          {/* Description (Left) */}
          <div className="hidden md:block w-1/4">
            <p className="text-white">{slides[currentIndex].desc}</p>
          </div>

          {/* Foreground Images Slider */}
          <div
            ref={imageSliderRef}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{ touchAction: 'pan-y' }}
            className="h-[40vh] md:h-[65vh] shrink-0 aspect-4/3 md:aspect-[4/3] relative overflow-hidden cursor-none pointer-events-auto"
          >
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
                      draggable={false}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
          <div className="md:hidden my-5 w-full text-center">
            <p className="text-white">{slides[currentIndex].desc}</p>
          </div>

          {/* Location (Right) */}
          <div className="text-center md:w-1/4 md:text-right">
            <p className="text-white">{slides[currentIndex].location}</p>
          </div>

        </div>

      </div>

      {/* Navigation Bars */}
      <div  className="absolute px-4 md:px-8 lg:px-16 cursor-pointer bottom-5 md:bottom-20  w-full justify-between z-20 flex items-end gap-2 pointer-events-auto">
        <div className="flex gap-x-5">

        <button
          onClick={(e) => {
            e.stopPropagation();
            goToSlide((currentIndex - 1 + slides.length) % slides.length);
          }}
          className="pointer-events-auto lg:hidden border border-white shrink-0  text-[#000000] pb-1.5 rounded-full p-2 bg-[#ffffff] transition-all"
          aria-label="Previous Slide"
        >
          <p>←</p>
        </button>
         <button
          onClick={(e) => {
            e.stopPropagation();
            goToSlide((currentIndex + 1) % slides.length);
          }}
          className="pointer-events-auto hidden md:block lg:hidden border border-white shrink-0  text-[#000000] pb-1.5 rounded-full p-2 bg-[#ffffff] transition-all"
          aria-label="Next Slide"
        >
          <p>→</p>
        </button>
            </div>
        <div ref={navBarRef} className="flex gap-2 items-end ">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(index);
              }}
              className={`transition-all duration-500 rounded-full w-1.5 ${currentIndex === index
                ? 'h-14 bg-white'
                : 'h-8 bg-white/30 hover:h-10 hover:bg-white/60'
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            goToSlide((currentIndex + 1) % slides.length);
          }}
          className="pointer-events-auto md:hidden border border-white shrink-0  text-[#000000] pb-1.5 rounded-full p-2 bg-[#ffffff] transition-all"
          aria-label="Next Slide"
        >
          <p>→</p>
        </button>
      </div>

      {isMounted && createPortal(
        <div
          ref={cursorRef}
          className="pointer-events-none opacity-0 fixed! left-0 top-0 z-[100] hidden md:flex h-24 w-24 items-center justify-center rounded-full border border-white text-xs  text-[#ffffff] "
        >
          <span ref={cursorTextRef}>
            &lt; DRAG &gt;
          </span>
        </div>,
        document.body
      )}
    </div>
  );
};

export default WorkSlider;
