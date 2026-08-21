import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
    <>
      <div className="w-full h-screen! center">

        <div style={{background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 5.6%, #0c0c0c 100%)"}} className="overlay absolute z-10 inset-0 w-full h-full"></div>

        <div className="relative z-10 text-center center gap-5 flex-col">
          <h6 className='text-white'>01/ Arrival</h6>
          <h1 data-para-effect className='capitalize text-dark'>Celebrations, <br /> thoughtfully composed.</h1>
          <img src="/images/home/heading_bottom_img.svg" alt="" />
        </div>

        <Image fill src="/images/home/hero_bg.png" className='cover absolute inset-0' alt="" />
      </div>
    </>
  )
}

export default Hero