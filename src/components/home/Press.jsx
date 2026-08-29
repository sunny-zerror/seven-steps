import Image from 'next/image';
import React from 'react';

const pressItems = [
  {
    title: "The Art Of The Indian Celebration",
    category: "Industry",
    date: "January 10, 2025",
    img: "/images/home/press/img1.png"
  },
  {
    title: "The Art Of The Indian Celebration",
    category: "Industry",
    date: "January 10, 2025",
    img: "/images/home/press/img2.png"
  },
  {
    title: "The Art Of The Indian Celebration",
    category: "Industry",
    date: "January 10, 2025",
    img: "/images/home/press/img3.png"
  }
];

const Press = () => {
  return (
    <div className=" py-12 md:py-24">
      <div className="container ">

        {/* Section Title */}
        <div className=" mb-6 md:mb-12 ">
          <h3 data-para-effect className="text-light">
            In The Press
          </h3>
        </div>

        {/* Grid Container */}
        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-8 max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory  max-md:pb-10 hide-scrollbar scroller_none">
          {pressItems.map((item, index) => (
            <div key={index} className="bg-[#181818] p-4 flex flex-col items-center w-[75vw] md:w-auto shrink-0 snap-center">

              {/* Image */}
              <div className="w-full aspect-square relative mb-8">
                <Image
                  data-blur-effect
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Content */}
              <div className="text-center flex flex-col gap-y-3 mb-4">
                <p className=" font-light ">
                  {item.title}
                </p>
                <p className="flex justify-center gap-4 text-orange">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Press;
