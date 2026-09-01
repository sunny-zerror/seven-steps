"use client";
import { useGSAP } from '@gsap/react';
import { RiArrowRightUpLine, RiCloseLine } from '@remixicon/react';
import gsap from 'gsap';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import SoundButton from './SoundButton';

const Header = () => {

  const [openForm, setOpenForm] = useState(false);
  const [startDate, setStartDate] = useState(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    gsap.set('.logo-img', {
      opacity: 0,
      filter: "blur(1vw)",
      y: "40vh"
    });

    tl.to(".header", { opacity: 1, duration: 0.1 })

    tl.to('.logo-img', {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.2,
      ease: "power2.out"
    })
      .to('.logo-img', {
        y: 0,
        scale:1,
        duration:0.8,
        ease: "power2.out"
      });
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
      if (window.lenis) {
        window.lenis.stop();
      } else {
        document.body.style.overflow = "hidden";
      }

      const tlOpen = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1.2 } })
      tlOpen.to(".form_open_paren", { opacity: 1, pointerEvents: "auto" }, 0)
      tlOpen.to(".open_paren", { scale: 1, transform: "rotateX(0) translateY(0)" }, 0)
      tlOpen.to(".open_left", { transform: "rotateY(0)" }, 0)
      tlOpen.to(".open_right", { transform: "rotateY(0)" }, 0)
    } else {
      if (window.lenis) {
        window.lenis.start();
      } else {
        document.body.style.overflow = "";
      }

      const tlClose = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1.2 } })
      tlClose.to(".open_left", { transform: "rotateY(50deg)" }, 0)
      tlClose.to(".open_right", { transform: "rotateY(-50deg)" }, 0)
      tlClose.to(".open_paren", { scale: 0.8, transform: "rotateX(35deg) translateY(120%)" }, 0)
      tlClose.to(".form_open_paren", { opacity: 0, pointerEvents: "none" }, 0)
    }
  }, [openForm])

  return (
    <>
    <SoundButton />
      <div className=" header opacity-0 pointer-events-none fixed py-5 w-full center top-0 left-0 z-[100]">
        <Image
          src="/logo.svg"
          alt="Seven Steps Logo"
          width={300}
          height={128}
          className=" w-20 md:w-28 scale-150 logo-img pointer-events-auto h-auto object-contain cursor-pointer"
          onClick={handleLogoClick}
        />
      </div>

      <button onClick={() => setOpenForm(!openForm)} className={` anim_div opacity-0 group w-fit text-[#ffffff] uppercase top-5 right-4 md:right-8 lg:right-16 z-[9999] flex items-center fixed `}>
        <div className="absolute h-px bg-white bottom-0 w-full origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-300 ease-out"></div>
        <div className="relative flex items-center justify-end">
          <div className={`flex items-center gap-1 transition-opacity duration-300 ${openForm ? 'opacity-100 delay-100' : 'opacity-0 absolute right-0 pointer-events-none'}`}>
            <span className="whitespace-nowrap">close</span>
            <RiCloseLine className='size-5 -translate-y-0.5'/>
          </div>
          <div className={`flex items-center gap-1 transition-opacity duration-300 ${!openForm ? 'opacity-100 delay-100' : 'opacity-0 absolute right-0 pointer-events-none'}`}>
            <span className="whitespace-nowrap">Get in touch</span>
            <RiArrowRightUpLine className='size-5 -translate-y-0.5'/>
          </div>
        </div>
      </button>

      <div className=" form_open_paren opacity-0 backdrop-blur-sm pointer-events-none fixed inset-0 z-[500] w-screen h-screen center p-5 perspective-[3000px] bg-black/50 ">
        <div className="md:w-[80%] open_paren  translate-y-[120%] scale-[0.8] rotate-x-[35deg] transform-3d md:flex">
          <div className="open_left origin-[right_center] rotate-y-[50deg] w-full md:w-1/2 max-sm:hidden transform-3d relative ">
            <Image fill className='cover' src="/images/home/hero.jpg" alt="" />
          </div>
          <div className=" open_right origin-[left_center] rotate-y-[-50deg] transform-3d w-full md:w-1/2 h-full bg-[#e3e2dc] p-6 md:p-10 flex flex-col justify-center overflow-y-auto">
            <div className="text-[#000000]  w-full">
              <h3 className="text-5xl  font-instrument mb-3">Let's Plan Your Event</h3>
              <p className=" mb-10 text-sm">Fill out the details below and our team will get back to you shortly.</p>

              <form className="space-y-8 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                <div className="flex gap-8">
                  <div className="flex-1 space-y-1">
                    <label className="text-sm uppercase  ">First Name</label>
                    <input type="text" className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30" placeholder="John" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Last Name</label>
                    <input type="text" className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30" placeholder="Doe" />
                  </div>
                </div>

                <div className="flex gap-8">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Email Address</label>
                    <input type="email" className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30" placeholder="john@example.com" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Phone Number</label>
                    <input type="tel" className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="flex gap-8">
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Event Date</label>
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => setStartDate(date)}
                      dateFormat="MMMM d, yyyy"
                      placeholderText="Select Date"
                      className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30"
                      wrapperClassName="w-full"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <label className="text-sm uppercase  ">Venue / Location</label>
                    <input type="text" className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent placeholder-black/30" placeholder="City or Venue Name" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm uppercase  ">Tell us about your event</label>
                  <textarea rows={5} className="w-full border-b border-black/30 mt-2 pb-1 focus:border-black outline-none transition-colors bg-transparent resize-none placeholder-black/30" placeholder="Decoration style, guest count, estimated budget, etc."></textarea>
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