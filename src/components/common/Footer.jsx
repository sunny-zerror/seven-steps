import Image from 'next/image';
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-screen h-screen relative flex flex-col items-center justify-center space-y-16 overflow-hidden text-center">
      {/* Background Image */}
      <div className="absolute w-full h-full inset-0 -z-10">
        <Image 
          src="/images/footer_bg.png" 
          alt="Footer Background" 
          fill 
          className="object-cover object-bottom" 
        />
      </div>

      {/* Top section: Logo */}
      <div className=" z-10 flex justify-center">
        <img src="/footer_logo.svg" alt="Seven Steps Logo" className="h-24 md:h-32 object-contain" />
      </div>

      {/* Middle section: Main quote */}
      <div className="z-10 flex flex-col items-center max-w-4xl px-4 gap-y-12 text-light ">
        <p className="flex text-[6rem]! flex-col items-center font-instrument ">
          <span>Every Celebration Begins</span>
          <span>With An Idea.</span>
        </p>
        <div className="flex flex-col items-center gap-y-3">
          <p className="">
            Tell Us Yours, And Let's See Where It Takes Us.
          </p>
          <p>
          <a href="mailto:hello@sevensteps.in" className="hover:underline">
            hello@sevensteps.in
          </a>
          </p>
        </div>
      </div>

      {/* Bottom section: Footer links */}
      <div className="absolute text-white uppercase bottom-5 flex justify-between w-full padding">
        <a href="#" className=" text-sm">Privacy Policy</a>
        <span className='text-sm'>© Seven Steps, all rights reserved {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
};

export default Footer;