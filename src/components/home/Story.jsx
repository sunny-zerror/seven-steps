"use client";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import StorySlider from "./StorySlider";

const slides = [
  { name: "BUDAPEST", year: "2024", image: "/images/home/story/img1.jpg" },
  { name: "PARIS", year: "2023", image: "/images/home/story/img2.jpg" },
  { name: "LONDON", year: "2022", image: "/images/home/story/img3.jpg" },
  { name: "ROME", year: "2024", image: "/images/home/story/img4.jpg" },
  { name: "VENICE", year: "2021", image: "/images/home/story/img5.png" },
  { name: "FLORENCE", year: "2023", image: "/images/home/story/img6.jpg" },
  { name: "TOKYO", year: "2024", image: "/images/home/story/img7.png" },
  { name: "KYOTO", year: "2022", image: "/images/home/story/img8.jpg" },
  { name: "OSAKA", year: "2021", image: "/images/home/story/img9.png" },
];

export default function Story() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    const container = containerRef.current;
    if (!cursor || !container) return;

    gsap.set(cursor, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50 });

    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.8,
        ease: "power3",
      });
    };

    const onMouseEnter = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.7)" });
    };

    const onMouseLeave = () => {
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

  return (
    <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center pt-12 md:pt-24">

      <div className="w-full container relative z-10">
        <div className="w-full mb-10 max-sm:text-center">
          <h6 className="">06 / The Story</h6>
        </div>

        {/* Title */}
        <div className="flex flex-col items-center w-80 md:w-full md:max-w-md mx-auto">
          <h2 data-para-effect className="flex flex-col w-full">
            <span className="text-left">
              <span className=" text-9xl md:text-[9rem] text-orange ">25 </span>
              <span className="text-light">Years,</span>
            </span>
            <span className="text-orange text-center">Thoughtfully</span>
            <span className="text-light text-right">Lived.</span>
          </h2>
        </div>

        {/* Divider Line */}
        <div className="flex flex-col items-center my-16">
          <img className="h-44" src="/images/home/stick.svg" alt="" />
        </div>

        {/* Text Columns */}
        <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-20 max-w-4xl mx-auto text-white">
          <p className="flex-1 text-center md:text-left">
            For Twenty-Five Years, Seven Steps Has Created Celebrations Shaped By
            Trust, Experience And An Instinct For The Details That Matter.
          </p>
          <p className="flex-1 text-center md:text-left">
            Our Work Begins With Listening Understanding The People, The Place And
            The Feeling That Will Shape Every Detail Of The Celebration.
          </p>
        </div>
      </div>

      {/* Slider Container */}
      <div
        ref={containerRef}
        data-blur-effect
        className="relative w-full z-10  flex justify-center overflow-visible cursor-none">
        <StorySlider slides={slides} />
      </div>

      {isMounted && createPortal(
        <div 
          ref={cursorRef} 
          className="pointer-events-none opacity-0 fixed! left-0 top-0 z-[100] hidden md:flex h-24 w-24 items-center justify-center rounded-full border border-white  text-[#ffffff]"
        >
          <span>
          &lt; DRAG &gt;
          </span>
        </div>,
        document.body
      )}
    </section>
  );
}
