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

        const scrollTween = gsap.to(track, {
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

        gsap.to(".cv_img_1", {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv_img_1",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right center",
                scrub: true
            }
        })
        gsap.to(".cv_img_2", {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv_img_2",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right center",
                scrub: true
            }
        })
        gsap.to(".cv_img_3", {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv_img_3",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right center",
                scrub: true
            }
        })
        gsap.to(".cv_img_4", {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv_img_4",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right center",
                scrub: true
            }
        })
        gsap.to(".cv_img_5", {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".cv_img_5",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right right",
                scrub: true
            }
        })
        gsap.to(".blur_txt_1", {
            filter: "blur(0px)",
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_txt_1",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })
        gsap.to(".blur_txt_2", {
            filter: "blur(0px)",
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_txt_2",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })
        gsap.to(".blur_txt_3", {
            filter: "blur(0px)",
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_txt_3",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })
        gsap.to(".blur_img_1", {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_img_1",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })
        gsap.to(".blur_img_2", {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_img_2",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })
        gsap.to(".blur_img_3", {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1.2,
            ease: "power1.inOut",
            stagger: { amount: 0.4 },
            scrollTrigger: {
                trigger: ".blur_img_3",
                containerAnimation: scrollTween,
                start: "left right",
                toggleActions: "play none none reverse",
            }
        })

        gsap.fromTo(".prlx_img_1", {
            x: 70
        }, {
            x: -70,
            ease: "none",
            scrollTrigger: {
                trigger: ".prlx_img_1",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true
            }
        })
        gsap.fromTo(".prlx_img_2", {
            x: 70
        }, {
            x: -70,
            ease: "none",
            scrollTrigger: {
                trigger: ".prlx_img_2",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true
            }
        })
        gsap.fromTo(".prlx_img_3", {
            x: 70
        }, {
            x: -70,
            ease: "none",
            scrollTrigger: {
                trigger: ".prlx_img_3",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true
            }
        })
        gsap.fromTo(".prlx_txt_1", {
            x: 70
        }, {
            x: -70,
            ease: "none",
            scrollTrigger: {
                trigger: ".prlx_txt_1",
                containerAnimation: scrollTween,
                start: "left right",
                end: "right left",
                scrub: true
            }
        })

    }, { scope: containerRef })

    return (
        <>
            <div ref={containerRef} className="story_paren my-12 md:my-24 w-screen h-[500vh] md:h-[300vw] relative">
                <div className="sticky top-0 h-screen overflow-hidden">
                    <div ref={trackRef} className="flex h-full w-max">

                        {/* slide1 */}
                        <div className=" h-full padding shrink-0 w-screen md:w-[60vw] gap-y-10 flex flex-col justify-center ">
                            <div className="w-[80%] flex justify-start">
                                <h6 className='text-orange'>03 / THE PRACTICE</h6>
                            </div>

                            <div className=" flex md:w-[80%] flex-col items-center justify-center">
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
                            <Image width={300} height={1080} className='absolute h-full w-auto left-0 z-10' src="/images/home/slider/curtain_left.png" alt="" />
                            <div className="w-full h-full relative overflow-hidden">
                                <Image fill className='cover cv_img_1 scale-150' src="/images/home/slider/img1.png" alt="" />
                            </div>

                            <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 w-[80vw] md:w-fit md:h-[80vh] aspect-4/5 bg-[#FFFAF1] z-10 space-y-10 items-center flex-col text-center justify-between">
                                <div className="flex flex-col gap-y-5">
                                    <span className='font-instrument text-3xl text-black'>01</span>
                                    <span className='font-instrument blur_txt_1 opacity-0 scale-95 blur-[1vw] uppercase text-[30vw] md:text-[22vh] text-black'>VISION</span>
                                </div>
                                <p className='text-[#2D2D2D]'>Design & Décor <br />Bespoke Invitations & Stationery</p>
                            </div>
                        </div>

                        {/* slide3 */}
                        <div className="h-full  pl-[20vh] pr-[40vh]! relative flex items-center gap-x-60">
                            <div className=" prlx_img_1 w-[30rem] h-fit aspect-square relative">
                                <Image fill className='cover' src="/images/home/slider/img2.jpg" alt="" />
                            </div>
                            <div className=" flex flex-col justify-between text-center gap-y-24">
                                <div className="relative center">
                                    <span className='font-instrument absolute left-0 text-3xl text-white'>02</span>
                                    <img src="/images/home/slider/curvy.svg" alt="" />
                                </div>
                                <div className="space-y-10 center flex-col">
                                    <h2 className='text-white blur_txt_2 opacity-0 scale-95 blur-[1vw]'>ORCHESTRATION</h2>
                                    <img className='h-44' src="/images/home/slider/stick_white.svg" alt="" />
                                    <p className='w-60 mx-auto'>Planning & Management Venue Sourcing Ceremony Planning RSVP & Hospitality Transport</p>
                                </div>
                            </div>
                        </div>

                        {/* slide4 */}
                        <div className="h-full aspect-5/6 relative">
                            <div className="absolute prlx_img_2 bottom-20 z-10 -translate-x-1/2 left-0 h-[50vh] aspect-3/4">
                                <Image fill className='cover' src="/images/home/slider/card_img_1.jpg" alt="" />
                            </div>
                            <div className="w-full h-full overflow-hidden relative ">
                                <Image fill className='  cv_img_2 scale-150 cover' src="/images/home/slider/img3.png" alt="" />
                            </div>
                            <div className="absolute prlx_img_3 top-20 translate-x-1/2 -right-1/2 h-[60vh] aspect-3/4">
                                <Image fill className='cover' src="/images/home/slider/card_img_2.jpg" alt="" />
                            </div>
                        </div>

                        {/* slide 4 */}
                        <div className="px-[50vh] flex items-end gap-x-32 pb-24 relative">

                            <div className="h-[40vh] z-20 aspect-3/2 relative overflow-hidden">
                                <Image fill className='cover blur_img_2 opacity-0 blur-[1vw]' src="/images/home/slider/card_img_4.jpg" alt="" />
                            </div>

                            <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 w-[80vw] md:w-fit md:h-[70vh] aspect-4/5 bg-[#05224D] z-10 space-y-10 items-center flex-col text-center justify-between">
                                <div className="flex flex-col gap-y-5 w-full">
                                    <div className="w-full  text-end">
                                        <span className='font-instrument text-3xl text-white'>03</span>
                                    </div>
                                    <span className=' prlx_txt_1 font-instrument absolute uppercase right-5 pt-10 text-[25vw] md:text-[20vh] text-white'>EXPERIENCE</span>
                                </div>
                                <p className='text-[#ffffff]'>Showflow & Technical Production <br /> Entertainment & Talent <br /> Food & Beverage Liaison</p>
                            </div>

                        </div>

                        {/* slide5 */}
                        <div className="h-full aspect-9/7 relative overflow-hidden">
                            <Image fill className='cover   cv_img_3 scale-150 cover' src="/images/home/slider/img4.jpg" alt="" />
                        </div>

                        {/* slide6 */}
                        <div className="h-full aspect-7/9 relative">
                            <div className="w-full h-full relative overflow-hidden">
                                <Image fill className='cover   cv_img_4 scale-150 cover' src="/images/home/slider/img5.jpg" alt="" />
                            </div>

                            <div className="p-5 flex  absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 w-[80vw] md:w-fit md:h-[60vh] aspect-4/5 bg-[#F57F31] z-10 space-y-10 items-center flex-col text-center justify-between">
                                <div className="flex flex-col gap-y-5">
                                    <span className=' font-instrument uppercase text-6xl text-black'>CAPTURE</span>
                                </div>
                                <div className="w-full aspect-[7/5] relative overflow-hidden">
                                    <Image fill className='cover blur_img_3 opacity-0  blur-[1vw]' src="/images/home/slider/card_img_5.jpg" alt="" />
                                </div>
                                <p className='text-[#2D2D2D]'>Photography & Videography <br />Gifting & Keepsakes</p>
                            </div>
                        </div>

                        {/* slide7 */}
                        <div className="h-full aspect-9/7 relative">
                            <div className="w-full h-full relative overflow-hidden z-5">
                                <Image fill className='cover   cv_img_5 scale-150 cover' src="/images/home/slider/img6.jpg" alt="" />
                            </div>
                            <Image width={300} height={1080} className='absolute h-full w-auto right-0 top-0 z-10' src="/images/home/slider/curtain_right.png" alt="" />
                        </div>

                    </div>

                </div>
            </div>
        </>
    )
}

export default PracticeSlider