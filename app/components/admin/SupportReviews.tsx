import { Pags } from '~/utils/functions';
import ModalLayout from '~/utils/ModalLayout';
import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa6';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import Imaged from '~/utils/Imaged';

const SupportReviews = () => {
    const support = [
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',
            status: 'resolved'
        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',
            status: 'resolved'
        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

        },
        {
            img: '/admin/img5.svg',
            name: 'Battery',
            reviewId: '08274342855',
            customer: 'John Doe',
            date: '03 Jan 2024',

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
                    <div className="text-[1.4rem]">Reviews</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">100 Reviews
                    </div>
                </div>
                <div className="w-full justify-end flex  items-center gap-5">
                    <div className="flex items-center gap-3 rounded-md px-2 py-1.5 cursor-pointer ">
                        <div className="">Spare parts</div>
                        <Imaged src={`/admin/chevron-down.svg`} className='size-8' />
                    </div>
                    <button className=''>See all</button>
                </div>
            </div>


            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            <th scope="col" className="px-4 w-[30%] py-3 ">
                                <div className="flex items-center gap-3">
                                    <Imaged src={`/admin/checkbox.svg`} className='size-8' />
                                    <div className="checkbox-all-search font-light " >Name</div>
                                </div>

                            </th>
                            <th scope="col" className=" px-6 py-3">
                                <div className="">Review ID</div>
                            </th>
                            <th scope="col" className="px-6  py-3">
                                Customer name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Rating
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
                                                <Imaged src={item.img} className="size-8" />
                                                <div className="">{item.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.reviewId}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.customer}
                                    </td>
                                    <td className="px-4 py-4 text-sm flex items-center justify-start">
                                        <div className="flex items-centers gap-1">
                                            {new Array(5).fill(0).map((item: any, i: any) => (
                                                    <FaStar className='text-orange-400' key={i} />
                                            ))}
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
                    <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  lg:w-[32rem]  mx-auto">
                        <div className="flex items-start gap-4 flex-col">
                            <Imaged onClick={closeview} src={`/admin/question.svg`} className="cursor-pointer size-8" />
                            <div className="">Review</div>
                            <div className="flex items-center gap-5">
                                <div className="gap-1 flex items-start flex-col">
                                    <div className=""> Spare parts: Battery</div>
                                </div>
                                <div className="">|</div>
                                <div className="bg-orange-100 flex px-3 py-1.5 items-center gap-2 rounded-full">
                                    <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                                    <div className="text-orange-600 text-[.9rem]">in progress</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5 ">
                                <div className="gap-1 flex items-start flex-col">
                                    <div className=""> 03 Jan 2024</div>
                                </div>
                                <div className="">|</div>
                                <div className="">081247599394</div>
                            </div>
                            <div className="">Review ID: 38348474855993</div>
                            <div className="w-full">
                                <Imaged src={`/admin/Image.svg`} className="size-14" />
                            </div>

                            <div className="flex items-start gap-4">
                                <Imaged src={`/admin/reviewimg.svg`} className="size-14" />
                                <div className="flex flex-col items-start ">
                                    <div className="">John Doe</div>
                                    <div className="mechcol text-[.8rem]">Lexus ix250 2019 user</div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="flex items-center gap-1">
                                        {new Array(5).fill(0).map((item,i) =>(
                                            <FaStar key={i} className='text-orange-400 '/>
                                        ))}
                                    </div>
                                    <div className="">4.7</div>
                                </div>
                            </div>
                            <div className="my-2">Battery is good!</div>
                            <div className="rounded-xl w-full border p-4 ">
                                <div className="">Your new project has been created. Invite colleagues to collaborate on this project.</div>
                            </div>


                            <div className="flex items-center gap-3">
                                <div className="w-6 h-1 bg-[#B42318]"></div>
                                <button onClick={closeview} className="text-[#B42318] text-[.8rem] font-bold ">Delete Review</button>
                            </div>
                        </div>

                    </div>
            </ModalLayout>}
        </div>
    )
}

export default SupportReviews