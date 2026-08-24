import Image from 'next/image'
import React from 'react'

const About = () => {
    return (
        <>
            <div className="container py-24 space-y-16">
                <div className="w-full flex justify-between">
                    <h6 className='text-orange'>02 / THE HOUSE  </h6>
                    <div className="">
                        <h3 data-para-effect className='flex flex-col w-[20rem]'>
                            <span className='text-light'>A house Build </span>
                            <span className='text-orange text-end'>for bespoke</span>
                            <span className='text-light text-center'>    Celebrations</span>
                        </h3>
                    </div>
                </div>

                <div className="w-[40%] capitalize mx-auto center gap-x-5 text-center">
                    <img src="/images/home/(.svg" alt="" />
                    <p>even Steps creates celebrations shaped by thoughtful design, careful planning and flawless execution. Backed by the infrastructure of <b> 70 EMG</b>, we bring together the people, experience and resources to create celebrations anywhere in the world.</p>
                    <img src="/images/home/).svg" alt="" />
                </div>
                <div className="center">
                    <img src="/images/home/stick.svg" alt="" />
                </div>

                <div data-blur-effect className="w-full aspect-video overflow-hidden relative">
                    <Image src="/images/home/about.jpg" fill className='cover' alt="" />
                </div>
            </div>
        </>
    )
}

export default About