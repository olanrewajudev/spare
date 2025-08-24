
import ModalLayout from '~/utils/ModalLayout';
import React, { useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { Pags } from '~/utils/functions';
import Imaged from '~/utils/Imaged';


const Supports = () => {
    const support = [
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'in progress'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'resolved'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'in progress'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'resolved'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'in progress'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'resolved'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'closed'
        },
        {
            img: '/admin/img.svg',
            name: 'John Doe',
            phone: '08274342855',
            ticketId: '934576823557',
            date: '03 Jan 2024',
            status: 'closed'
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
                    <div className="text-[1.4rem]">Support</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">100 Issues
                    </div>
                </div>
                <div className="w-full justify-end flex  items-center gap-5">
                    <div className="flex items-center gap-3 rounded-md px-2 py-1.5 cursor-pointer ">
                        <div className="">Vehicle owners</div>
                        <Imaged src={`/admin/chevron-down.svg`} className="size-8" />
                    </div>
                    <button className=''>See all</button>
                </div>
            </div>


            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            <th scope="col" className="px-4 py-3 ">
                                <div className="flex items-center gap-3">
                                    <Imaged src={`/admin/checkbox.svg`} className="size-8" />
                                    <div className="checkbox-all-search font-light " >Name</div>
                                </div>

                            </th>
                            <th scope="col" className=" px-6 py-3">
                                <div className="">Ticket ID</div>
                            </th>
                            <th scope="col" className="px-6  py-3">
                                Phone number
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Ticket Status
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Date
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {support.map((item: any, i: any) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr onClick={() => setScreen(1)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                    <td className="px-4 py-4 ">
                                        <div className="flex items-center gap-3 w-full">
                                            <Imaged src={`/admin/checkbox.svg`} className="size-8" />
                                            <div className="flex items-center gap-3">
                                                <Imaged src={item.img}  className="size-10" />
                                                <div className="">{item.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.phone}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.ticketId}
                                    </td>
                                    <td className="px-4 py-4 text-sm flex items-center justify-start">
                                        <div className={`${item.status === 'in progress' ? 'bg-[#fffaeb] text-[#FB6514]' : item.status === 'closed' ? 'bg-[#f2f4f7] text-[#344054]' : 'bg-[#ecfdf3] text-[#027A48]'} flex items-center gap-2 px-3 py-1 rounded-full text-[.7rem] text-center`}>
                                            <div className={`w-2 h-2 rounded-full ${item.status === 'in progress' ? 'bg-[#FEB273] ' : item.status === 'closed' ? 'bg-[#667085]' : 'bg-[#12B76A] '}`}></div>
                                            {item.status}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.date}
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
                        {Pags.map((item: any, index: any) => (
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
                    <div className="lg:w-[32rem] mx-auto bg-white  rounded-md p-3">
                        <Imaged onClick={closeview} src={`/admin/support.svg`} className='cursor-pointer size-12'/>

                        <div className="my-5 flex items-center justify-between w-full">
                            <div className="">Support</div>
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-orange-200">
                                <div className="h-2 w-2 rounded-full bg-orange-600"></div>
                                <div className="text-orange-400">in progress</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="text-[.8rem]">Ticket ID: 0290401485 </div>
                            <div className="">|</div>
                            <div className="flex items-center gap-2">
                                <div className="text-[.8rem]"> Status:</div>
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border">
                                    <div className="text-[.8rem]">Open</div>
                                    <Imaged src={`/admin/chevron-down.svg`} className='size-8 cursor-pointer' />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                        <Imaged src={`/admin/img.svg`}  className="size-10" />
                        <div className="mechcol text-[.8rem]">John Doe | 08027462929 | 03 Jan 2024</div>
                        </div>

                        <div className="my-4">Ticket Description</div>
                        <div className="p-4 rounded-xl w-full h-32 border">
                            <div className="">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempora ex obcaecati sit magni suscipit quam.</div>
                        </div>
                        <div className="my-4">Answer</div>
                        <div className="p-4 rounded-xl w-full h-32 border">
                            <div className="">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempora ex obcaecati sit magni suscipit quam.</div>
                        </div>
                        <div className="flex items-center gap-2 my-5 cursor-pointer">
                        <Imaged src={`/admin/minus.svg`}  className='size-9' />
                        <div className="text-red-600">Delete Support Entry</div>
                        </div>
                        <div className="my-6 flex items-center gap-5 w-full">
                            <button onClick={closeview} className=' py-2.5 rounded-md border w-1/2'>Cancel</button>
                            <button onClick={closeview} className=' py-2.5 rounded-md text-white w-1/2 purplebg '>Edit</button>
                        </div>
                    </div>
            </ModalLayout>}
        </div>
    )
}

export default Supports