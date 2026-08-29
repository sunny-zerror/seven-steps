"use client";
import React from "react";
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
  return (
    <section className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center pt-12 md:pt-24">

      <div className="w-full container relative z-10">
        <div className="w-full mb-10 max-sm:text-center">
          <h6 className="">06 / The Story</h6>
        </div>

        {/* Title */}
        <div className="flex flex-col items-center w-52 md:w-full md:max-w-md mx-auto">
          <h2 data-para-effect className="flex flex-col w-full">
            <span className="text-left">
              <span className=" text-7xl md:text-[9rem] text-orange ">25 </span>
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
        data-blur-effect
        className="relative w-full z-10  flex justify-center overflow-visible">
        <StorySlider slides={slides} />
      </div>
    </section>
  );
}
