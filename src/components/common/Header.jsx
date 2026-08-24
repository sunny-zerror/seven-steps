"use client";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import React from 'react'

const Header = () => {
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    gsap.set('.logo-img', {
      opacity: 0,
      filter: "blur(1vw)",
      scale: 0.95,
      y: "40vh"
    });

    tl.to(".header", { opacity: 1, duration: 0.1 })

    tl.to('.logo-img', {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      duration: 1.2,
      ease: "power2.out"
    })
      .to('.logo-img', {
        y: 0,
        duration: 1.2,
        ease: "power2.inOut"
      }, "+=0.3");
  });

  return (
    <>
      <div className=" header opacity-0 absolute py-10 w-full center top-0 left-0 z-[100]">
        <Image
          src="/logo.svg"
          alt="Seven Steps Logo"
          width={300}
          height={128}
          className="w-36 logo-img h-auto object-contain"
        />
      </div>
    </>
  );
}

export default Header