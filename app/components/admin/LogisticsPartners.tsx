
import ModalLayout from '~/utils/ModalLayout';
import { Pags } from '~/utils/functions';
import Imaged from '~/utils/Imaged'
import React, { useState } from 'react'
import { CiLocationOn } from 'react-icons/ci';
import { FaStar } from 'react-icons/fa6';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';


const LogisticsPartners = () => {

    const logistics = [
        {
            img: '/admin/logistics-avatar.svg',
            name: 'SwiftDeliver Logistics',
            location: 'Ibadan, Oyo',
            email: 'user@gmail.com',
            vehicle: 'Tata cx352',
            status: 'offline'
        },
        {
            img: '/admin/logistics-avatar.svg',
            name: 'ReliableFreight Solutions',
            location: 'Lagos',
            email: 'user@gmail.com',
            vehicle: 'Tata cx352',
            status: 'online'
        },
    ]

    const [screen, setScreen] = useState(0)
    const closeview = () => {
        setScreen(0)
    }
    return (
        <div className="w-full rounded-xl py-4 my-10 border">
            <div className="flex items-center justify-between w-full px-4">
                <div className="flex items-center gap-3 w-full ">
                    <div className="text-[1.4rem]">Logistics Partners</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">100 logistics partners
                    </div>
                </div>
                <button className='w-[10%]'>See all</button>
            </div>

            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            <th scope="col" className="px-4 py-3 ">
                                <div className="flex items-center gap-3">
                                    <Imaged src={`/admin/checkbox.svg`} className='size-10' />
                                    <div className="checkbox-all-search font-light " >Name</div>
                                </div>

                            </th>
                            <th scope="col" className=" px-6 py-3">
                                <div className="">Location</div>
                            </th>
                            <th scope="col" className="px-6  py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Delivery Vehicle
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {logistics.map((item: any, i: any) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                    <td className="px-4 py-4 ">
                                        <div className="flex items-center gap-3 w-full">
                                            <Imaged src={`/admin/checkbox.svg`} className='size-10' />
                                            <div className="flex items-center gap-3">
                                                <Imaged src={item.img} className='size-10' />
                                                <div className="">{item.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.location}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.email}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.vehicle}
                                    </td>
                                    <td className="px-4 py-4 text-sm flex items-center justify-start">
                                        <div className={`${item.status === 'offline' ? 'bg-[#fffaeb] text-[#FB6514]' : 'bg-[#ecfdf3] text-[#027A48]'} flex items-center gap-2 px-3 py-1 rounded-full text-[.7rem] text-center`}>
                                            <div className={`w-2 h-2 rounded-full ${item.status === 'offline' ? 'bg-[#FEB273] ' : 'bg-[#12B76A] '}`}></div>
                                            {item.status}
                                        </div>
                                    </td>
                                    <td onClick={() => setScreen(1)} className="px-6 py-4">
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

            {screen === 1 && <ModalLayout closeview={closeview}>
                <div className="lg:max-w-[90%] rounded-xl bg-white p-8 mx-auto items-center justify-center ">
                    <div className="w-full lg:flex items-start gap-10 ">
                        <div className="lg:w-1/2 mb-10 lg:mb-0">
                            <div className="flex items-center gap-3">
                                <Imaged onClick={closeview} className='cursor-pointer size-10' src={`/admin/arrow-bk.svg`} />
                                <Imaged src={`/admin/logistics-avatar.svg`} className="size-10" />
                                <div className="text-[1.3rem]">SwiftDeliver Logistics</div>
                                <Imaged src={`/admin/heroicon.svg`}className="size-10" />

                            </div>
                            <div className="mt-5 flex items-start gap-3">
                                <div className="text-[2rem] font-bold">₦23,000</div>
                                <div className="px-3 py-1.5 rounded-full font-bold bg-[#ede8ed] main text-[.7rem] ">Total earnings</div>
                                <div className="w-24 px-3  h-8 flex border rounded-xl items-center gap-2">
                                    <input type='text' className='outline-none  w-2/3 h-full text-[.6rem]' value={2024} />
                                    <Imaged src={`/admin/chevron-down.svg`} className="size-10" />
                                </div>
                            </div>

                            <div className="mt-5 text-[.9rem] flex items-center gap-4">
                                <div className="">Joined 03 Jan 2024</div>
                                <div className="flex items-center gap-2">
                                    <div className="border h-10 border-gray-200"></div>
                                    <div className="">Tata cx352</div>
                                    <div className="border h-10 border-gray-200"></div>
                                    <div className="flex items-center gap-1">
                                        {new Array(5).fill(0).map((item: any, i: any) => (
                                            <FaStar className='text-orange-400' key={i} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="my-5 flex items-center gap-2">
                                <CiLocationOn className='text-[1rem]' />
                                <div className="">Isolo, Lagos</div>
                            </div>
                            <div className="my-5 mechcol">SwiftDeliver Logistics have 78 deliveries on NSpare </div>

                            <div className="mt-6 w-full border rounded-xl py-8 px-5">
                                <div className="">SwiftDeliver Logistics’ numbers</div>
                                <hr className='my-6' />
                                <div className="ml-3 ">
                                    <div className="flex items-start justify-between gap-5">
                                        <div className="flex items-start gap-2 w-3/4">
                                            <Imaged src={`/admin/zon_box.svg`}className="size-10" />
                                            <div className="flex flex-col items-center">
                                                <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                                <div className="h-32 border w-[2px]"></div>
                                            </div>
                                            <div className="px-1">Number of deliveries <strong>78</strong></div>
                                        </div>
                                    </div>
                                    <div className="flex items-start justify-between gap-5">
                                        <div className="flex items-start gap-2 w-3/4">
                                            <Imaged src={`/admin/clock.svg`}className="size-10" />
                                            <div className="flex flex-col items-center">
                                                <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                                <div className="h-32 border w-[2px]"></div>
                                            </div>
                                            <div className="px-1">Avg. delivery time: <strong>15 mins</strong></div>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between gap-5 ">
                                        <div className="flex items-start gap-2 w-3/4">
                                            <Imaged src={`/admin/chat.svg`}className="size-10" />
                                            <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                                            <div className="px-1">Avg. customer feedback: <strong>"Good"</strong></div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5 my-5 flex-col ">
                                        <button className='w-[70%] py-2.5 border-[#53389e] main rounded-md border'>Generate analytic report</button>
                                        <button className='w-[70%] py-2.5 border-red-400 text-red-500 rounded-md border'>Delete logistics partner</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 ">
                            <div className="w-full">
                                <Imaged src={`/admin/logisticsimg.svg`} className='size-32' />
                                <hr className='my-4' />
                                <div className="mr-2 font-bold">Customer reviews about SwiftDeliver Logistics</div>

                                <div className="flex items-start w-full justify-between my-5">
                                    <div className="flex items-center gap-2">
                                        <Imaged src={`/admin/img3.svg`} className='size-12' />
                                        <div className="flex items-start  flex-col">
                                            <div className="">Jimmi Daniels</div>
                                            <div className="text-[.7rem]">Lexus ix250 2021 user</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        {new Array(5).fill(0).map((item, i) => (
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
            </ModalLayout>}
        </div>
    )
}

export default LogisticsPartners