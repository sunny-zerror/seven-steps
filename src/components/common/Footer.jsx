import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import Flip from 'gsap/dist/Flip';
import Image from 'next/image';
import React from 'react';
gsap.registerPlugin(ScrollTrigger, Flip);

const Footer = () => {
  useGSAP(() => {

    ScrollTrigger.create({
      trigger: ".footer_logo_sec",
      start: "top center",
      onEnter: () => {
        const logo = document.querySelector(".logo-img");
        const footerSec = document.querySelector(".footer_logo_sec");
        const dummyLogo = document.querySelector(".footer-logo-img");

        if (!logo || !footerSec || !dummyLogo) return;

        const state = Flip.getState(logo);

        dummyLogo.style.display = "none";

        logo.classList.remove("w-20", "w-24", "md:w-36", "scale-150");
        logo.classList.add("w-50", "md:w-60");

        footerSec.appendChild(logo);

        Flip.from(state, {
          duration: 0.8,
          ease: "power2.out",
          absolute: true
        });
      },
      onLeaveBack: () => {
        const logo = document.querySelector(".logo-img");
        const header = document.querySelector(".header");
        const dummyLogo = document.querySelector(".footer-logo-img");

        if (!logo || !header || !dummyLogo) return;

        const state = Flip.getState(logo);

        logo.classList.add("w-20", "md:w-36", "scale-150");
        logo.classList.remove("w-50", "md:w-60", "w-60");

        header.appendChild(logo);
        dummyLogo.style.display = "block";

        Flip.from(state, {
          duration: 0.8,
          ease: "power2.out",
          absolute: true
        });
      }
    });

    if (window.innerWidth < 1020) return
    gsap.from(".footer_bg", {
      y: -200,
      ease: "none",
      scrollTrigger: {
        trigger: ".footer",
        start: "top bottom",
        end: "bottom bottom",
        scrub: true,
      }
    });

  })
  return (
    <footer className=" footer w-screen h-[100vh] md:h-[150vh] relative  flex flex-col items-center justify-center  text-center">



      <div className="w-full h-full overflow-hidden absolute inset-0">
        {/* Background Image */}
        <div className=" footer_bg absolute w-full h-full inset-0 -z-10">
          <Image
            src="/images/footer_bg.png"
            alt="Footer Background"
            fill
            className="object-cover  "
          />
        </div>
      </div>

      {/* Top section: Logo */}
      <div className=" z-10 footer_logo_sec flex h-[30vh] md:h-[50vh] pt-6 justify-center items-center md:items-end">
        <Image
          src="/logo.svg"
          alt="Seven Steps Logo"
          width={300}
          height={128}
          className="w-50 md:w-60 footer-logo-img opacity-0 h-auto object-contain "
        />
      </div>

      {/* Middle section: Main quote */}
      <div className="z-10 flex flex-col h-[70vh] md:h-screen justify-center items-center max-w-4xl px-4 relative">
        <p className="absolute top-12 md:top-24 text-light ">
          Every celebration <br /> begins with an idea.
        </p>
        <p data-para-effect className="flex flex-col text-[3rem]! md:text-[6.25rem]! font-instrument text-center">
          <span className="text-light capitalize">tell us your’s, and let’s </span>
          <span className="text-light capitalize">see where it takes us</span>
        </p>
      </div>

      {/* Bottom section: Footer links */}
      <div className="absolute text-white uppercase bottom-5 flex justify-between w-full padding">
        <a href="#" className=" text-xs md:text-sm">Privacy Policy</a>
        <span className='text-xs md:text-sm'>© Seven Steps, all rights reserved {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
};

export default Footer;