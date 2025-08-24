import Imaged from '~/utils/Imaged'
import React from 'react'
import { LuX } from 'react-icons/lu'
import { MdCheck } from 'react-icons/md'
import { TbMessageDots } from "react-icons/tb";
import { FiPhone } from "react-icons/fi";
import { HiOutlineVideoCamera } from "react-icons/hi2"
import { NairaSign } from '~/utils/functions';
import Forminput from '~/utils/Forminput';

export default function Requests() {
    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className='text-3xl font-bold my-10'>Requests</div>
            <div className='grid grid-cols-1 lg:grid-cols-5 gap-8'>
                <div className='lg:col-span-2 border rounded-lg px-4'>
                    {new Array(8).fill(null).map((item, index) => (
                        <div key={index} className={`pt-5 pb-3 flex justify-between px-4 ${index === 7 ? '' : 'border-b'}`}>
                            <div className='flex gap-2'>
                                <div>
                                    <Imaged src="/authtowing/img1.svg" width={35} height={35} />
                                </div>
                                <div className='flex flex-col gap-3'>
                                    <div className='flex flex-col gap-1'>
                                        <div className='capitalize font-medium'>olivia rhye</div>
                                        <div className='text-xs text-zinc-600'>08134567890</div>
                                    </div>
                                    <div className='text-xs text-zinc-400'>3, Fola Agoro Roundabout Yaba, Lagos</div>
                                </div>
                            </div>
                            <div className='flex gap-2'>
                                <div className='w-11 h-11 rounded-full bg-[#ecfdf3] text-green-700 flex items-center justify-center text-2xl'><MdCheck /></div>
                                <div className='w-11 h-11 rounded-full bg-[#fdf3f2] text-red-600 flex items-center justify-center text-2xl'><LuX /></div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='lg:col-span-3 border rounded-lg p-4 h-[48rem]'>
                    <div className='text-sm pb-5 border-b text-zinc-500'>Booking placed <span className='font-medium'>Thur, 17 Aug 2024 / 10:00 AM</span></div>
                    <div className='flex flex-col gap-4 py-6 border-b'>
                        <div className='capitalize font-medium text-lg'>customer information</div>
                        <div className='flex justify-between'>
                            <div className='flex gap-2'>
                                <div>
                                    <Imaged src="/authtowing/img1.svg" width={35} height={35} />
                                </div>
                                <div className='flex flex-col'>
                                    <div className='capitalize font-medium'>olivia rhye</div>
                                    <div className='text-xs text-zinc-600'>08134567890</div>
                                </div>
                            </div>
                            <div className='flex gap-4'>
                                <div className='bg-[#f2f4f7] w-9 h-9 rounded-full flex items-center justify-center text-lg text-purple'>
                                    <TbMessageDots />
                                </div>
                                <div className='bg-[#f2f4f7] w-9 h-9 rounded-full flex items-center justify-center text-lg text-purple'>
                                    <FiPhone />
                                </div>
                                <div className='bg-[#f2f4f7] w-9 h-9 rounded-full flex items-center justify-center text-lg text-purple'>
                                    <HiOutlineVideoCamera />
                                </div>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <button className='py-2 px-3 bg-primary rounded-lg text-white font-medium'>Accept request</button>
                            <button className='py-2 px-3 bg-[#f2f4f7] rounded-lg font-medium'>Decline request</button>
                        </div>
                    </div>
                    <div className='py-6 border-b'>
                        <div className='flex'>
                            <div className='flex flex-col gap-3'>
                                <div className='font-medium'>Delivery item(s)</div>
                                <div className='bg-[#ede8ed] w-fit p-2 rounded-3xl'>
                                    <Imaged src="/logistics/camera.svg" width={80} height={80} />
                                </div>
                            </div>
                            <div className='flex flex-col gap-6 mt-8'>
                                <div className='text-primary capitalize text-sm font-medium'>alternator (honda odyssey)</div>
                                <div className='flex flex-col'>
                                    <div className='text-xs text-primary font-medium '>
                                        Quantity: 80
                                    </div>
                                    <div className='font-bold text-xl'>{NairaSign}30,000</div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-4 mt-5'>
                            <div className='flex flex-col gap-1'>
                                <div className='text-zinc-700 capitalize'>pickup address:</div>
                                <div className='text-purple'>23, Fola Agoro Roundabout Yaba, Lagos</div>
                            </div>
                            <div className='flex flex-col gap-1'>
                                <div className='text-zinc-700 capitalize'>delivery address</div>
                                <div className='text-purple'>31, Afolabi Brown Estate, Pako Busstop, Akoka, Lagos</div>
                            </div>
                        </div>
                    </div>
                    <div className='pt-5'>
                        <div className='flex flex-col gap-2'>
                            <div className='text-zinc-700'>Special Instruction (s)</div>
                            <Forminput formtype='textarea'  className="!bg-[#fcfcfd] !border" placeholder="This is a door step delivery and item(s) can be given to the security man at the gate once confirmed with customer to do so."/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}