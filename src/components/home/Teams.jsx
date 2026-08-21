import Image from 'next/image'
import React from 'react'
import { RiArrowRightLine } from '@remixicon/react'

const Teams = () => {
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
            <div className="w-full aspect-video relative">
                <Image fill className='cover brightness-80' src="/images/home/teams/group.png" alt="" />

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
                            <Image fill className="cover" src="/images/home/teams/img1.png" alt="Ananya Mehra" />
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
                            <Image fill className="cover" src="/images/home/teams/img2.png" alt="Ananya Mehra" />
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
                            <Image fill className="cover" src="/images/home/teams/img3.png" alt="Ananya Mehra" />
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