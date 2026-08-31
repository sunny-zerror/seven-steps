"use client"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import SplitText from 'gsap/dist/SplitText'
import Image from 'next/image'
import React from 'react'
gsap.registerPlugin(ScrollTrigger, SplitText)

const Hero = () => {

  useGSAP(() => {

    const text = new SplitText(".heading_split", { type: "words", wordsClass: "word text-dark" })
    gsap.set(text.words, {
      filter: "blur(1vw)",
      opacity: 0,
      scale: 0.95,
    })
    const intro_tl = gsap.timeline({ delay: 2 })
    intro_tl.to(".hero_paren", { opacity: 1, duration: 0.1 })
    intro_tl.to(".hero_bg_img", {
      opacity: 1,
      duration: 1.2,
      ease: "power2.inOut"
    })
    intro_tl.to(text.words, {
      filter: "blur(0px)",
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: "power1.inOut",
      stagger: { amount: 0.4 },
    })
    intro_tl.to([".anim_div", ".sound_btn"], {
      opacity: 1,
      duration: 1.2,
      ease: "power2.inOut"
    })


    if (window.innerWidth < 1020) return

    gsap.to(".hero_bg_img", {
      y: 200,
      filter: "brightness(0)",
      ease: "none",
      scrollTrigger: {
        trigger: ".hero_paren",
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    })
  })

  return (
    <>
      <div className=" hero_paren opacity-0 w-full h-screen! flex justify-center overflow-hidden relative">

        <div style={{ background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 5.6%, #0c0c0c 100%)" }} className="overlay absolute z-10 inset-0 w-full h-full"></div>

        <div className="relative z-10 text-center flex justify-end items-center pb-5 gap-5 flex-col">
          <h6 className='text-white opacity-0 anim_div'>01/ The Opening</h6>
          <h1 className=' heading_split capitalize text-dark'>Remarkable Occasions. <br />Global Celebrations.</h1>
          <img src="/images/home/heading_bottom_img.svg" className='opacity-0 anim_div w-44 md:w-96' alt="" />
        </div>

        <video className='cover absolute inset-0 hero_bg_img brightness-100 opacity-0' loop muted playsInline autoPlay src="/videos/video.mp4"></video>
      </div>
    </>
  )
}

export default Hero