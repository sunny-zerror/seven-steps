'use client'

import Image from 'next/image'
import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const PracticeSlider = () => {
    const containerRef = useRef(null)
    const trackRef = useRef(null)

    useGSAP(() => {
        const track = trackRef.current
        const container = containerRef.current

        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth)

        const tween = gsap.to(track, {
            x: getScrollAmount,
            ease: 'none',
            scrollTrigger: {
                trigger: container,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
                invalidateOnRefresh: true,
            }
        })

        return () => {
            tween.kill()
        }
    }, { scope: containerRef })

    return (
        <>
            <div ref={containerRef} className="story_paren my-24 w-screen h-[600vh] relative">
                <div className="sticky top-0 h-screen overflow-hidden">
                    <div ref={trackRef} className="flex h-full w-max">

                        {/* slide1 */}
                        <div className=" h-full padding shrink-0 w-[60vw] gap-y-10 flex flex-col justify-center ">
                        <div className="w-[80%] flex justify-start">
                            <h6 className='text-orange'>03 / THE PRACTICE</h6>
                        </div>

                        <div className=" flex w-[80%] flex-col items-center justify-center">
                            <div className="flex flex-col gap-y-10 w-full">
                                <h2 data-para-effect className='flex flex-col w-full'>
                                    <span className='text-light'>Considered <span className='text-orange'>Deeply</span></span>
                                    <span className='text-orange text-center'>Crafted</span>
                                    <span className='text-light text-end'>Without Compromise.</span>
                                </h2>
                                <p className="capitalize ">
                                    We bring together creative direction, planning, production and <br className="hidden md:block" /> hospitality to shape celebrations of distinction.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* slide2 */}
                    <div className="h-full aspect-video shrink-0 relative">
                        <img className='absolute h-full left-0 z-10' src="/images/home/slider/curtain_left.png" alt="" />
                        <Image fill className='cover' src="/images/home/slider/img1.png" alt="" />

                        <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 h-[80vh] aspect-4/5 bg-[#FFFAF1] z-10 space-y-10 items-center flex-col text-center justify-between">
                            <div className="flex flex-col gap-y-5">
                                <span className='font-instrument text-3xl text-black'>01</span>
                                <span className='font-instrument uppercase text-[22vh] text-black'>VISION</span>
                            </div>
                            <p className='text-[#2D2D2D]'>Design & Décor <br />Bespoke Invitations & Stationery</p>
                        </div>
                    </div>

                    {/* slide3 */}
                    <div className="h-full  pl-[20vh] pr-[40vh]! relative flex items-center gap-x-60">
                        <div className="w-[30rem] h-fit aspect-square relative">
                            <Image fill className='cover' src="/images/home/slider/img2.png" alt="" />
                        </div>
                        <div className=" flex flex-col justify-between text-center gap-y-24">
                            <div className="relative center">
                                <span className='font-instrument absolute left-0 text-3xl text-white'>02</span>
                                <img src="/images/home/slider/curvy.svg" alt="" />
                            </div>
                            <div className="space-y-10 center flex-col">
                                <h2 className='text-white'>ORCHESTRATION</h2>
                                <img className='h-44' src="/images/home/slider/stick_white.svg" alt="" />
                                <p className='w-60 mx-auto'>Planning & Management Venue Sourcing Ceremony Planning RSVP & Hospitality Transport</p>
                            </div>
                        </div>
                    </div>

                    {/* slide4 */}
                    <div className="h-full aspect-3/4 relative">
                        <div className="absolute bottom-20 z-10 -translate-x-1/2 left-0 h-[50vh] aspect-3/4">
                            <Image fill className='cover' src="/images/home/slider/card_img_1.png" alt="" />
                        </div>
                        <Image fill className='cover' src="/images/home/slider/img3.png" alt="" />
                        <div className="absolute top-20 translate-x-1/2 right-0 h-[60vh] aspect-3/4">
                            <Image fill className='cover' src="/images/home/slider/card_img_2.png" alt="" />
                        </div>
                    </div>

                    {/* slide 4 */}
                    <div className="px-[25vh] flex items-end gap-x-32 pb-24 relative">
                        <div className="h-[50vh] aspect-square  relative">
                            <Image fill className='cover' src="/images/home/slider/card_img_3.png" alt="" />
                        </div>
                        <div className="h-[30vh] z-20 aspect-3/2 relative">
                            <Image fill className='cover' src="/images/home/slider/card_img_4.png" alt="" />
                        </div>

                        <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 h-[70vh] aspect-4/5 bg-[#05224D] z-10 space-y-10 items-center flex-col text-center justify-between">
                            <div className="flex flex-col gap-y-5 w-full">
                                <div className="w-full  text-end">
                                    <span className='font-instrument text-3xl text-white'>03</span>
                                </div>
                                <span className='font-instrument absolute uppercase right-5 pt-10 text-[20vh] text-white'>EXPERIENCE</span>
                            </div>
                            <p className='text-[#ffffff]'>Showflow & Technical Production <br /> Entertainment & Talent <br /> Food & Beverage Liaison</p>
                        </div>

                    </div>

                    {/* slide5 */}
                    <div className="h-full aspect-9/7 relative">
                        <Image fill className='cover' src="/images/home/slider/img4.png" alt="" />
                    </div>

                    {/* slide6 */}
                    <div className="h-full aspect-7/9 relative">
                        <Image fill className='cover' src="/images/home/slider/img5.png" alt="" />

                        <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 h-[60vh] aspect-4/5 bg-[#F57F31] z-10 space-y-10 items-center flex-col text-center justify-between">
                            <div className="flex flex-col gap-y-5">
                                <span className='font-instrument uppercase text-6xl text-black'>CAPTURE</span>
                            </div>
                            <div className="w-full aspect-[7/5] relative">
                                <Image fill className='cover' src="/images/home/slider/card_img_5.png" alt="" />
                            </div>
                            <p className='text-[#2D2D2D]'>Photography & Videography <br />Gifting & Keepsakes</p>
                        </div>
                    </div>

                    {/* slide7 */}
                    <div className="h-full aspect-9/7 relative">
                        <Image fill className='cover' src="/images/home/slider/img6.png" alt="" />
                        <img className='absolute h-full right-0 z-10' src="/images/home/slider/curtain_right.png" alt="" />
                    </div>

                    </div>

                </div>
            </div>
        </>
    )
}

export default PracticeSlider