import Image from 'next/image'
import React from 'react'

const About = () => {
    return (
        <>
            <div className="container py-12 md:py-24 space-y-8 md:space-y-16">
                <div className="w-full flex max-sm:flex-col max-sm:items-center justify-between">
                    <h6 className='text-orange'>02 / THE HOUSE  </h6>
                    <div className="">
                        <h3 data-para-effect className='flex flex-col md:w-[30rem]'>
                            <span className='text-light'>Exceptional Celebrations </span>
                            <span className='text-orange text-end'>beautifully orchestrated.</span>
                        </h3>
                    </div>
                </div>

                <div className="md:w-[40%] capitalize mx-auto center gap-x-5 text-center">
                    <img src="/images/home/(.svg" className='h-60' alt="" />
                    <div className="space-y-5">
                    <p>For over twenty-seven years, we have planned, designed and delivered remarkable weddings and celebrations around the world.<b> 70 EMG</b>, we bring together the people, experience and resources to create celebrations anywhere in the world.</p>
                    <p>Every detail considered.</p>
                    <p>Every moment effortless.</p>
                    </div>
                    <img src="/images/home/).svg" className='h-60' alt="" />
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