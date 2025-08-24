import { Pags } from '~/utils/functions';
import ModalLayout from '~/utils/ModalLayout';
import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa6';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import Imaged from '~/utils/Imaged';

type componentProps = {
    logic: string 
    adtype: string 
    listing: boolean
}

const AdCenter = ({ logic, adtype, listing = false }: componentProps) => {
    const ads = [
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'open'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'open'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'open'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'open'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'open'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'Mr. Mechanic flash sales',
            duration: '6 days',
            opendate: '03 Jan 2024',
            closed: '09 Jan 2024',
            status: 'closed'
        },
    ]

    const [screen, setScreen] = useState(1)
    const close =()=>{
        setScreen(1)
    }
    return (
        <div className="w-full rounded-xl py-4 my-10 border">
            <div className="flex items-center justify-between w-full px-4 ">
                <div className="flex items-center gap-3 w-full ">
                    <div className="text-[1.4rem]">{logic}</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">{adtype}
                    </div>
                </div>
                <div className="flex items-center gap-6 justify-end text-sm w-full">
                    <div className="flex items-center gap-5 border rounded-md px-2 py-1.5 cursor-pointer">
                        <div className="truncate">Mechanics</div>
                        <Imaged src={`/admin/chevron-down.svg`} className="size-10" />
                    </div>
                    <button className='truncate'>See all</button>
                </div>
            </div>

            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            <th scope="col" className="px-4 py-3 ">
                                <div className="flex items-center gap-3">
                                    <Imaged src={`/admin/checkbox.svg`} className="size-10" />
                                    <div className="checkbox-all-search font-light " >Name</div>
                                </div>

                            </th>
                            <th scope="col" className=" px-6 py-3">
                                <div className="">Duration</div>
                            </th>
                            <th scope="col" className="px-6  py-3">
                                Open Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Closed Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ads.map((item: any, i: any) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr onClick={() => setScreen(2)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                    <td className="px-4 py-4 ">
                                        <div className="flex items-center gap-3 w-full">
                                            <Imaged src={`/admin/checkbox.svg`} className="size-10" />
                                            <div className="flex items-center gap-3">
                                                <Imaged src={item.img} className="size-10" />
                                                <div className="">{item.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.duration}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.opendate}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.closed}
                                    </td>
                                    <td className="px-4 py-4 text-sm flex items-center justify-start">
                                        <div className={`${item.status === 'closed' ? 'bg-[#fff1f3] text-[#df809d]' : 'bg-[#ecfdf3] text-[#027A48]'} flex items-center gap-2 px-3 py-1 rounded-full text-[.7rem] text-center`}>
                                            <div className={`w-2 h-2 rounded-full ${item.status === 'closed' ? 'bg-[#f75379] ' : 'bg-[#12B76A] '}`}></div>
                                            {item.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-[.7rem] text-[#866686]">view more</div>
                                    </td>
                                </tr>

                            )

                        })}

                    </tbody>
                </table>
                <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                    <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <IoArrowBack className='mt-1' /> <div className="">previous</div>
                    </div>
                    <div className="flex item-center gap-3">
                        {Pags.map((item: string, index: number) => (
                            <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-semibold' : ''}`}>
                                {item}
                            </div>
                        ))}
                    </div>
                    <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <div className="">next</div> <IoArrowForward className='mt-1' />
                    </div>
                </div>
            </div>
            {screen === 2 && !listing && <ModalLayout closeview={close}>
                <div className="w-full flex items-center justify-between ">
                    <div className="max-w-xl mx-auto bg-white  rounded-md p-8">
                        <div className="flex items-center gap-4">
                            <Imaged onClick={() => setScreen(1)} src={'/admin/arrow-bk.svg'} className="size-10 cursor-pointer" />
                            <Imaged src={'/admin/logistics-avatar.svg'} className="size-10" />
                            <div className="">Mr. Mechanic flash sales!</div>
                        </div>
                        <div className="flex items-base gap-3 my-5">
                            <div className="">Promo advert</div>
                            <div className="py-1 px-1 w-fit  rounded-full text-[.6rem] bg-green-100 text-green-600">open for 6 days</div>
                        </div>
                        <div className="my-5 flex items-center gap-3">
                            <div className="">Location: Isolo, Lagos | Rating: 4.5</div>
                            <div className="flex items-center gap-1">
                                {new Array(5).fill(0).map((item: any, i: any) => (
                                    <div className="" key={i}><FaStar className='text-orange-400 flex' /></div>
                                ))}
                            </div>
                        </div>
                        <div className="my-5">Open date: 03 Jan 2024 | Close date: 09 Jan 2024</div>

                        <div className="w-full rounded-xl p-4 border">
                            <div className="flex items-start justify-between flex-col">
                                <div className="flex items-start flex-col gap-2">
                                    <div className="">Ad details</div>
                                    <div className="mt-5 w-full  rounded-xl border p-3">
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi ad necessitatibus libero, aperiam id sunt velit. Recusandae veritatis aperiam corrupti.
                                    </div>
                                </div>
                            </div>
                            <div className="relative w-full h-44 mt-7">
                                <Imaged src="/admin/Image.svg" className='object-cover rounded-2xl'/>
                            </div>
                            <div className="my-3 w-fit text-red-500 px-5 py-2.5 rounded-md border">Delete ad</div>
                        </div>
                    </div>
                </div>
            </ModalLayout>}

            {screen === 2 && listing && <ModalLayout closeview={close}>
                <div className="w-full flex items-center justify-between ">
                    <div className="lg:w-6xl mx-auto bg-white  rounded-md p-8">
                        <div className="flex items-center gap-4">
                            <Imaged onClick={() => setScreen(1)} className='cursor-pointer size-10' src={'/admin/arrow-bk.svg'}  />
                            <Imaged src={'/admin/logistics-avatar.svg'} className="size-10" />
                            <div className="text-[1.3rem] font-bold">Mr. Mechanic</div>
                            <div className="px-3 bg-green-100 py-1 rounded-full">
                                <div className="text-green-600 text-[.7rem]">open for 6 days</div>
                            </div>
                        </div>
                        <div className="my-5 flex items-center gap-3">
                            <div className="">Location: Isolo, Lagos | Rating: 4.5</div>
                            <div className="flex items-center gap-1">
                                {new Array(5).fill(0).map((item: any, i: any) => (
                                    <div className="" key={i}><FaStar className='text-orange-400 flex' /></div>
                                ))}
                            </div>
                        </div>
                        <div className="my-5">Open date: 03 Jan 2024 | Close date: 09 Jan 2024</div>
                    </div>
                </div>
            </ModalLayout>}
        </div>
    )
}

export default AdCenter