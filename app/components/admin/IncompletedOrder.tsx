import Imaged from '~/utils/Imaged'
import React from 'react'
import { FaStar } from 'react-icons/fa6'

const IncompletedOrder = () => {
  return (
    <div className="flex w-full items-center justify-center  ">
    <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full  mx-auto">
        <div className="w-full flex items-start gap-10 ">
            <div className="w-1/2 ">
                <div className="flex items-center gap-3">
                    <Imaged className='cursor-pointer size-10' src={`/admin/arrow-bk.svg`} />
                    <div className="light">Battery incomplete</div>
                </div>

                <div className="mt-5 flex items-start gap-3">
                    <div className="text-[2rem] font-bold">₦23,000</div>
                    <div className="px-2 py-.5 flex items-center gap-1 rounded-full bg-green-100 text-[.6rem] text-[#228b5f]">

                        <div className="w-1 h-1 rounded-full bg-green-600"></div>
                        <div className="">completed</div>
                    </div>
                </div>

                <div className="mt-5 flex items-center gap-4">
                    <div className="">Vendor: Jimmi Daniels</div>
                    <div className="flex items-center gap-2">
                        <div className="border h-10 border-gray-200"></div>
                        <div className="">03 Jan 2024</div>
                        <div className="flex">
                            {new Array(5).fill(0).map((item: any, i: any) => (
                                    <FaStar className='text-orange-400' key={i} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 mt-5">
                    <div className="">Tracking no: 90636388733</div>
                    <div className="border h-10 border-gray-200"></div>
                    <div className="">Order no: 07448838383</div>
                </div>
                <div className="flex items-center gap-2 mt-5">
                    <div className="">Order Qty:2 (N12,500/unit)</div>
                    <div className="border h-10 border-gray-200"></div>
                    <div className="">Payment method: Wallet</div>
                </div>


                <div className="mt-6 w-full border rounded-xl py-3 px-5">
                    <div className="">Order Timeline</div>
                    <hr className='my-6' />
                    <div className="ml-3 ">
                        <div className="flex items-start justify-between gap-5">
                            <div className="flex items-start gap-2 w-3/4">
                                <Imaged src={`/admin/tick.svg`} className="size-10" />
                                <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                    <div className="h-20 border w-[2px]"></div>
                                </div>
                                <div className="px-3">Order confirmed with tracking number</div>
                            </div>
                            <div className="w-1/4 text-[.6rem] mechcol">12/12/23 | 13:23</div>
                        </div>
                        <div className="flex items-start justify-between gap-5">
                            <div className="flex items-start gap-2 w-3/4">
                                <Imaged src={`/admin/Work.svg`} className="size-10" />
                                <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                    <div className="h-20 border w-[2px]"></div>
                                </div>
                                <div className="px-3">Item picked up from vendor</div>
                            </div>
                            <div className="w-1/4 text-[.6rem] mechcol">12/12/23 | 13:23</div>
                        </div>
                        <div className="flex items-start justify-between gap-5">
                            <div className="flex items-start gap-2 w-3/4">
                                <Imaged src={`/admin/send.svg`} className="size-10" />
                                <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                    <div className="h-20 border w-[2px]"></div>
                                </div>
                                <div className="px-3">Item picked up from vendor</div>
                            </div>
                            <div className="w-1/4 text-[.6rem] mechcol">12/12/23 | 13:23</div>
                        </div>
                        <div className="flex items-start justify-between gap-5">
                            <div className="flex items-start gap-2 w-3/4">
                                <Imaged src={`/admin/bag.svg`} className="size-10" />
                                <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                <div className="px-3">Item picked up from vendor</div>
                            </div>
                            <div className="w-1/4 text-[.6rem] mechcol">12/12/23 | 13:23</div>
                        </div>
                    </div>

                    <button className='py-2 px-6 text-[#4A1B4A] rounded-md border mt-8 mb-5 border-[#4A1B4A] '>View order receipt</button>

                </div>
            </div>
            <div className="w-1/2 ">
                <div className="w-full">
                    <Imaged src={`/admin/Image.svg`} className='size-32' />
                    <hr className='my-4' />
                    <div className="mr-2 font-bold">Customer review</div>

                    <div className="flex items-start w-full justify-between my-5">
                        <div className="flex items-center gap-2">
                            <Imaged src={`/admin/img3.svg`} className='size-32' />
                            <div className="flex items-start  flex-col">
                                <div className="">Jimmi Daniels</div>
                                <div className="text-[.7rem]">Lexus ix250 2019 user</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            {new Array(5).fill(0).map((item: any, i: any) => (
                                    <FaStar className='text-orange-400' key={i} />
                            ))}
                            <div className="ml-2">4.8</div>
                        </div>
                    </div>
                    <div className="">“These Toyota brake pads are a game-changer for my Lexus ix250 2019! The braking performance is exceptional, offering smooth and responsive stops every time. I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners! I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners! thanks to NSpare. I highly recommend these brake pads to fellow”</div>
                    <hr className='mt-3' />
                </div>
            </div>
        </div>


    </div>
</div>
  )
}

export default IncompletedOrder