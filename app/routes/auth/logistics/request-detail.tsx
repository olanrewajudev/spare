 
import UpdateStatusModal from '~/components/logistics/UpdateStatusModal'
import Forminput from '~/utils/Forminput'
import Imaged from '~/utils/Imaged'
import { NairaSign } from '~/utils/functions'
import React, { useState } from 'react'
import { FiLoader } from 'react-icons/fi'
import { IoArrowBackSharp } from 'react-icons/io5'
import { Link } from 'react-router'

const ServicesData = [
    {
        title: 'Order confirmed with service order id number',
        date: '12/12/23 | 13:23',
        img: '/logistics/icon1.svg'
    },
    {
        title: 'Vehicle issue confirmed by towing service',
        img: '/logistics/icon2.svg'
    },
    {
        title: 'Towing service enroute to vehicle owner location',
        img: '/logistics/icon3.svg'
    },
    {
        title: 'Vehicle towed successfully to preferred location',
        img: '/logistics/icon4.svg'
    },
]

export default function RequestDetail() {
    const [view, setView] = useState(false)

    return (
        <>
            {view && <UpdateStatusModal
                closeview={() => setView(false)}
            />}
            <div className='w-11/12 lg:w-10/12 mx-auto my-10'>
                <Link to="/logistics/schedule" className='text-3xl'>
                    <IoArrowBackSharp />
                </Link>
                <div className='mt-10 border w-full p-4 rounded-lg'>
                    <div className='pb-6 border-b flex flex-col gap-2'>
                        <div className='flex flex-col gap-1'>
                            <div className='font-medium text-lg'>ID #020</div>
                            <div className='text-sm text-zinc-500'>Booking placed <span className='font-medium'>Thur, 17 Aug 2024 / 10:00 AM</span></div>
                        </div>
                        <div className='flex gap-4 items-center'>
                            <div className='capitalize text-lg'>delivery status</div>
                            <div className='py-1.5 px-4 border border-black rounded-lg'>
                                <div className='flex gap-1 items-center capitalize font-medium rounded-full py-1 px-2 text-xs w-fit bg-[#FFFAEB] text-orange-700'>
                                    <FiLoader />
                                    <div>processing</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='py-6 border-b flex flex-col gap-5'>
                        <div className='text-lg font-medium capitalize'>customer information</div>
                        <div className='flex gap-3'>
                            <div>
                                <Imaged src="/authtowing/img1.svg" width={35} height={35} />
                            </div>
                            <div className='flex flex-col'>
                                <div className='capitalize font-medium'>olivia rhye</div>
                                <div className='text-xs text-zinc-600'>08134567890</div>
                            </div>
                        </div>
                    </div>
                    <div className='py-6 border-b'>
                        <div>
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
                        <div className="border border-slate-300 rounded-xl p-5 mt-10">
                            <div className='grid grid-cols-1 lg:grid-cols-5'>
                                <div className='col-span-2'>
                                    <div className="border-b pt-2 pb-3 capitalize font-medium text-lg">order timeline</div>
                                    <div className="">
                                        <div className="pt-5">
                                            {ServicesData.map((item, index) => (
                                                <div className="relative" key={index}>
                                                    <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                    {index !== ServicesData.length - 1 && (
                                                        <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>)}<div className="flex justify-between pb-10">
                                                        <div className='flex items-center gap-5'>
                                                            <Imaged src={item.img} width={25} height={100} alt="NSpare" />
                                                            <div className="w-3/4 text-sm">{item.title}</div>
                                                        </div>
                                                        <div className="text-slate-500 text-xs">{item.date}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <button className="border border-primary py-2 px-5 text-sm text-primary rounded-lg capitalize" onClick={() => setView(true)}>update delivery status</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='pt-5'>
                        <div className='flex flex-col gap-2'>
                            <div className='text-zinc-700'>Special Instruction (s)</div>
                            <Forminput formtype='textarea' className="!bg-[#fcfcfd] !border" placeholder="This is a door step delivery and item(s) can be given to the security man at the gate once confirmed with customer to do so." />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}