import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import React from 'react';
gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  useGSAP(()=>{
            if(window.innerWidth < 1020) return
    gsap.from(".footer_bg", {
      y: -200,
      ease: "none",
      scrollTrigger: {
        trigger: ".footer",
        start: "top bottom",
        end: "top top",
        scrub: true,
      }
    })
  })
  return (
    <footer className=" footer w-screen h-screen relative z-[200] flex flex-col items-center justify-center space-y-16 overflow-hidden text-center">
      {/* Background Image */}
      <div className=" footer_bg absolute w-full h-full inset-0 -z-10">
        <Image 
          src="/images/footer.jpg" 
          alt="Footer Background" 
          fill 
          className="object-cover object-bottom brightness-50" 
        />
      </div>

      {/* Top section: Logo */}
      <div className=" z-10 flex justify-center">
        <Image 
          src="/footer_logo.svg" 
          alt="Seven Steps Logo" 
          width={300} 
          height={128} 
          className="h-24 md:h-32 w-auto object-contain" 
        />
      </div>

      {/* Middle section: Main quote */}
      <div className="z-10 flex flex-col items-center max-w-4xl px-4 gap-y-12 relative">
        <p data-para-effect className="flex flex-col text-5xl! md:text-[6rem]! font-instrument text-center">
          <span className="text-light">Every Celebration Begins</span>
          <span className="text-light">With An Idea.</span>
        </p>
        <div className="flex flex-col items-center gap-y-3 text-light">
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