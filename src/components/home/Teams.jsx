'use client';
import Image from 'next/image'
import React from 'react'
import { RiArrowRightLine } from '@remixicon/react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)

const Teams = () => {

    useGSAP(() => {
        gsap.fromTo(".team_bg", {
            y: -100
        }, {
            y: 100,
            ease: "none",
            scrollTrigger: {
                trigger: ".teams_paren",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        })
    })

    return (
        <>
            <div className="py-24 space-y-16">
                <div className="container h-fit grid grid-cols-3">
                    <div className="col-span-2">
                        <h5 className='text-orange'>04 / THE PEOPLE</h5>
                    </div>
                    <div className="col-span-1">
                        <p>A collective of creative minds, experienced hands     and meticulous planners — bringing every celebration to life with care and precision.  </p>
                    </div>
                </div>

                <div className="teams_paren w-full aspect-video overflow-hidden relative">
                    <div className="w-full team_bg h-full brightness-80 ">
                        <Image data-blur-effect fill className='  cover' src="/images/home/teams/group.png" alt="" />
                    </div>

                    <div className="absolute! bottom-20 left-0 h-fit! container">
                        <h2 data-para-effect className='text-light'>The Minds Behind <br /> The Occasion </h2>
                    </div>
                </div>

                {/* Team Members Section */}
                <div className="container h-fit ">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-24 relative">

                        {/* Person 1 */}
                        <div className="flex flex-col w-full pt-32 h-fit">
                            <div className="w-full aspect-8/9 overflow-hidden relative mb-4">
                                <Image data-blur-effect fill className="cover" src="/images/home/teams/img1.png" alt="Ananya Mehra" />
                            </div>
                            <div className="flex justify-between items-start w-full">
                                <div className="flex flex-col">
                                    <h5 className="text-light font-khula">ANANYA MEHRA</h5>
                                    <p className="text-white">Creative Director</p>
                                </div>
                                <img className='w-8' src="/icons/arrow_right.svg" alt="" />
                            </div>
                        </div>

                        {/* Person 2 */}
                        <div className="flex flex-col w-full space-y-24 h-fit relative">
                            <div className=" flex h-60 justify-center">
                                <img src="/images/home/stick.svg" alt="" className="h-full object-contain" />
                            </div>
                            <div className="w-full aspect-8/9 overflow-hidden relative mb-4">
                                <Image data-blur-effect fill className="cover" src="/images/home/teams/img2.png" alt="Ananya Mehra" />
                            </div>
                            <div className="flex justify-between items-start w-full">
                                <div className="flex flex-col">
                                    <h5 className="text-light font-khula">ANANYA MEHRA</h5>
                                    <p className="text-white">Creative Director</p>
                                </div>
                                <img className='w-8' src="/icons/arrow_right.svg" alt="" />
                            </div>
                        </div>

                        {/* Person 3 */}
                        <div className="flex flex-col w-full pt-32 h-fit">
                            <div className="w-full aspect-8/9 overflow-hidden relative mb-4">
                                <Image data-blur-effect fill className="cover" src="/images/home/teams/img3.png" alt="Ananya Mehra" />
                            </div>
                            <div className="flex justify-between items-start w-full">
                                <div className="flex flex-col">
                                    <h5 className="text-light font-khula">ANANYA MEHRA</h5>
                                    <p className="text-white">Creative Director</p>
                                </div>
                                <img className='w-8' src="/icons/arrow_right.svg" alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Teams