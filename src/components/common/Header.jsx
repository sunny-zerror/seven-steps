"use client";
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

const Header = () => {

  const [openForm, setOpenForm] = useState(false)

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
  const handleLogoClick = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {

    if (openForm) {
      const tlOpen = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1.2 } })
      tlOpen.to(".form_open_paren", { opacity: 1, pointerEvents: "auto" }, 0)
      tlOpen.to(".open_paren", { scale: 1, transform: "rotateX(0) translateY(0)" }, 0)
      tlOpen.to(".open_left", { transform: "rotateY(0)" }, 0)
      tlOpen.to(".open_right", { transform: "rotateY(0)" }, 0)
    } else {
      const tlClose = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1.2 } })
      tlClose.to(".open_left", { transform: "rotateY(50deg)" }, 0)
      tlClose.to(".open_right", { transform: "rotateY(-50deg)" }, 0)
      tlClose.to(".open_paren", { scale: 0.8, transform: "rotateX(35deg) translateY(120%)" }, 0)
      tlClose.to(".form_open_paren", { opacity: 0, pointerEvents: "none" }, 0)
    }
  }, [openForm])

  return (
    <>
      <div className=" header opacity-0 fixed py-6 w-full center top-0 left-0 z-[100]">
        <Image
          src="/logo.svg"
          alt="Seven Steps Logo"
          width={300}
          height={128}
          className=" w-24 md:w-36  logo-img h-auto object-contain cursor-pointer"
          onClick={handleLogoClick}
        />
      </div>

      <button onClick={() => setOpenForm(!openForm)} className={`bg-[#D26D25] anim_div opacity-0 text-[#ffffff]  center px-4 py-3 pb-2 transition-colors duration-300 uppercase hover:bg-transparent  border border-transparent fixed top-5 right-5 z-[9999] ${openForm ? "hover:border-black hover:text-[#000000]" : "hover:border-white"} `}>{openForm ? "close" : "book Now"}</button>

      <div className=" form_open_paren opacity-0 backdrop-blur-sm pointer-events-none fixed inset-0 z-[500] w-screen h-screen center p-2 perspective-[3000px]">
        <div className="w-full open_paren h-full translate-y-[120%] scale-[0.8] rotate-x-[35deg] transform-3d md:flex">
          <div className="open_left origin-[right_center] rotate-y-[50deg] w-full md:w-1/2 max-sm:hidden h-[30vh] md:h-full transform-3d relative ">
            <Image fill className='cover' src="/images/home/hero.jpg" alt="" />
          </div>
          <div className=" open_right origin-[left_center] rotate-y-[-50deg] transform-3d w-full md:w-1/2 h-full bg-[#e3e2dc] p-6 md:p-12 flex flex-col justify-center overflow-y-auto">
            <div className="text-black  w-full">
              <h3 className="text-5xl font-instrument mb-3">Let's Plan Your Event</h3>
              <p className=" mb-10 text-sm">Fill out the details below and our team will get back to you shortly.</p>

              <form className="space-y-8 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                <div className="flex gap-8">
                  <div className="flex-1 space-y-1">
                    <label className="text-sm uppercase  ">First Name</label>
                    <input type="text" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-gray-300" placeholder="John" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Last Name</label>
                    <input type="text" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-gray-300" placeholder="Doe" />
                  </div>
                </div>

                <div className="flex gap-8">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Email Address</label>
                    <input type="email" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-gray-300" placeholder="john@example.com" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Phone Number</label>
                    <input type="tel" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-gray-300" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="flex gap-8">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Event Date</label>
                    <input type="date" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent text-gray-700" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Venue / Location</label>
                    <input type="text" className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-gray-300" placeholder="City or Venue Name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm uppercase  ">Tell us about your event</label>
                  <textarea rows={5} className="w-full border-b border-gray-300 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent resize-none placeholder-gray-300" placeholder="Decoration style, guest count, estimated budget, etc."></textarea>
                </div>

                <button type="submit" className="bg-[#D26D25] text-[#ffffff] px-8 py-3 w-max mt-4 hover:bg-gray-800 transition-colors uppercase text-sm">
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default Header