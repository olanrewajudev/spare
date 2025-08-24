import Imaged from '~/utils/Imaged'
import { NairaSign } from '~/utils/functions'
import React from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'
import { FiLoader } from 'react-icons/fi'
import { IoArrowDown } from 'react-icons/io5'
import { LuX } from 'react-icons/lu'
import { MdCheck } from 'react-icons/md'
import { Link } from 'react-router'


const TableHeaders = [
    "Order no",
    "Date",
    "Customer",
    "Status",
    "Cost",
    ""
]


const TableData = [
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'completed',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'in progress',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'completed',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'in progress',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'completed',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'completed',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'completed',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'canceled',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'canceled',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
    {
        order_no: 3036,
        date: 'Jan 6, 2022',
        time: '2:00 pm',
        status: 'in progress',
        img: `/authtowing/img1.svg`,
        user: 'Olivia Rhye',
        number: '08199576868',
        cost: '20,000',
        slug: 'details1'
    },
]


export default function Schedule() {
    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className='text-3xl font-bold my-10'>Schedule</div>
            {/* =================   TABLE COMPONENT =============== */}
            <div className="mb-10">
                <div className="shad rounded-lg">
                    <div className={`grid grid-cols-9 `}>
                        {TableHeaders.map((item, index) => (
                            <div className={`border-b flex items-center text-sm gap-4 bg-slate-200/50 py-3 px-3 ${index === 2 ? 'col-span-4' : 'col-span-1'}`} key={index}>
                                <div className='flex items-center gap-2'>
                                    {index == 0 && <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>} {item}
                                    {index == 1 && <IoArrowDown className='text-slate-500' />}
                                </div>
                            </div>
                        ))}
                    </div>
                    {TableData.map((item, index) => (
                        <Link key={index} to={`/logistics/schedule/${item.slug}`}>
                            <div className='grid grid-cols-9 border-b'>
                                <div className="flex items-center gap-3 p-3">
                                    <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>
                                    <div className=' font-[550]'>#{item.order_no}</div>
                                </div>
                                <div className="col-span-1 truncate text-sm p-3 flex flex-col">
                                    <div>{item.date}</div>
                                    <div className='text-[grey]'>{item.time}</div>
                                </div>
                                <div className="col-span-4 truncate text-sm p-3 flex gap-2 items-center">
                                    <Imaged src={item.img} width={35} height={35} alt="NSpare" />
                                    <div className='flex flex-col gap-1'>
                                        <div className=''>{item.user}</div>
                                        <div className='text-[grey]'>{item.number}</div>
                                    </div>
                                </div>
                                <div className="col-span-1 truncate text-sm p-3 flex items-center">
                                    <div className={`flex gap-1 items-center capitalize font-medium rounded-full py-2 px-4 text-xs w-fit ${item.status === 'completed' && 'bg-[#ECFDF3] text-green-700'}  ${item.status === 'canceled' && 'bg-[#f5e1e1] text-red-700'}   ${item.status === 'in progress' && 'bg-[#FFFAEB] text-orange-700'}`}>
                                        {item.status === 'completed' && <MdCheck />}
                                        {item.status === 'canceled' && <LuX />}
                                        {item.status === 'in progress' && <FiLoader />}
                                        <div className="">{item.status}</div>
                                    </div>
                                </div>
                                <div className='col-span-1 truncate text-sm p-3 flex items-center text-[grey]'>{NairaSign}{item.cost}</div>
                                <div className="col-span-1 truncate text-sm p-3 text-zinc-500 flex items-center"> <div className="w-fit ml-auto"><FaEllipsisVertical /></div> </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}