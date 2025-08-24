 
import Imaged from '~/utils/Imaged'
import { NairaSign } from '~/utils/functions'
import React, { useState } from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'
import { FiLoader } from 'react-icons/fi'
import { IoArrowDown, IoArrowDownSharp, IoArrowForward, IoArrowUpSharp } from 'react-icons/io5'
import { LuX } from 'react-icons/lu'
import { MdCheck } from 'react-icons/md'


const Days = [
    "All",
    "Today",
    "This week",
    "Last 3 months",
    "Last 6 months",
    "This year",
]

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


export default function Dashboard() {
    const [query, setQuery] = useState('This year')

    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className="grid grid-cols-1  self-start my-10">
                <div>
                    <div className="text-3xl mb-3">Welcome back, Darasimi</div>
                    <div className="text-zinc-500">Track and manage your orders and inventory</div>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4'>
                <div className='text-3xl font-bold'>Insights</div>
                <div className="w-full overflow-x-auto scrollsdown">
                    <div className='w-fit'>
                        <div className='flex items-center font-medium border rounded-lg truncate'>
                            {Days.map((item, index) => (
                                <div key={index}>
                                    <div className={`p-3 cursor-pointer ${index === 5 ? 'border-r-0 rounded-r-lg' : 'border-r'} ${index === 0 && 'rounded-l-lg'} ${query === item ? 'bg-black text-white' : 'text-zinc-700 '}`} onClick={() => setQuery(item)}>{item}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5'>
                <div className='p-3 border border-zinc-300 rounded-lg flex flex-col gap-1 truncate'>
                    <div className='text-zinc-500'>Total sales</div>
                    <div className='text-2xl font-bold'>258</div>
                    <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                        <IoArrowUpSharp />
                        <div>20.91% from last year</div>
                    </div>
                </div>
                <div className='p-3 border border-zinc-300 rounded-lg flex flex-col gap-1 truncate'>
                    <div className='text-zinc-500'>Completed orders</div>
                    <div className='text-2xl font-bold'>150</div>
                    <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                        <IoArrowUpSharp />
                        <div>20.91% from last year</div>
                    </div>
                </div>
                <div className='p-3 border border-zinc-300 rounded-lg flex flex-col gap-1 truncate'>
                    <div className='text-zinc-500'>Pending orders</div>
                    <div className='text-2xl font-bold'>7</div>
                    <div className='py-1 px-2 bg-[#fdf3f2] text-red-600 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                        <IoArrowDownSharp />
                        <div>20.91% from last year</div>
                    </div>
                </div>
            </div>
            <div className='border w-full rounded-lg p-4 mt-5'>
                <div className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-1'>
                        <div className='text-2xl font-bold'>Earnings</div>
                        <div className='text-zinc-600'>How much you have made as a logistics partner</div>
                    </div>
                    <div className='flex flex-col'>
                        <div className='text-2xl font-bold'>{NairaSign}20,000</div>
                        <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                            <IoArrowUpSharp />
                            <div>20.91% from last year</div>
                        </div>
                        <div className='mt-5 relative w-full h-52'>
                            <Imaged src="/logistics/bar-chat.svg" fill className="object-cover"/>
                        </div>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-6 mt-5 gap-8 mb-10'>
                <div className='lg:col-span-4'>
                    <div className='flex justify-between mb-5'>
                        <div className='text-3xl font-bold'>Orders</div>
                        <div className="flex items-center gap-2 text-purple font-medium">
                            <div>All appointments</div>
                            <IoArrowForward />
                        </div>
                    </div>
                    {/* =================   TABLE COMPONENT =============== */}
                    <div>
                        <div className="shad rounded-lg">
                            <div className={`grid grid-cols-6 lg:grid-cols-8 `}>
                                {TableHeaders.map((item, index) => (
                                    <div className={`border-b flex items-center text-sm gap-4 bg-slate-200/50 py-3 px-3 ${index === 2 && 'lg:col-span-2'}  ${index === 3 && 'lg:col-span-2'}`} key={index}>
                                        <div className='flex items-center gap-1'>
                                            {index == 0 && <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>} {item}
                                            {index == 1 && <IoArrowDown className='text-slate-500' />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {TableData.map((item, index) => (
                                <div className='grid grid-cols-6 lg:grid-cols-8 border-b' key={index}>
                                    <div className="flex items-center gap-1 p-3">
                                        <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>
                                        <div className=' font-[550]'>#{item.order_no}</div>
                                    </div>
                                    <div className="truncate text-sm p-3 flex flex-col">
                                        <div>{item.date}</div>
                                        <div className='text-[grey]'>{item.time}</div>
                                    </div>
                                    <div className="lg:col-span-2 truncate text-sm p-3 flex gap-2 items-center">
                                        <Imaged src={item.img} width={35} height={35} alt="NSpare" />
                                        <div className='flex flex-col gap-1'>
                                            <div className=''>{item.user}</div>
                                            <div className='text-[grey]'>{item.number}</div>
                                        </div>
                                    </div>
                                    <div className="lg:col-span-2 truncate text-sm p-3 flex items-center">
                                        <div className={`flex gap-1 items-center capitalize font-medium rounded-full py-2 px-4 text-xs w-fit ${item.status === 'completed' && 'bg-[#ECFDF3] text-green-700'}  ${item.status === 'canceled' && 'bg-[#f5e1e1] text-red-700'}   ${item.status === 'in progress' && 'bg-[#FFFAEB] text-orange-700'}`}>
                                            {item.status === 'completed' && <MdCheck />}
                                            {item.status === 'canceled' && <LuX />}
                                            {item.status === 'in progress' && <FiLoader />}
                                            <div className="">{item.status}</div>
                                        </div>
                                    </div>
                                    <div className='truncate text-sm p-3 flex items-center text-[grey]'>{NairaSign}{item.cost}</div>
                                    <div className="truncate text-sm p-3 text-zinc-500 flex items-center"> <div className="w-fit ml-auto"><FaEllipsisVertical /></div> </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='lg:col-span-2'>
                    <div className='flex justify-between mb-5'>
                        <div className='text-3xl font-bold'>Order requests</div>
                        <div className="flex items-center gap-2 text-purple font-medium">
                            <div>See all</div>
                            <IoArrowForward />
                        </div>
                    </div>
                    <div className='lg:col-span-2 border rounded-lg px-2'>
                        {new Array(6).fill(null).map((item, index) => (
                            <div key={index} className={`pt-5 pb-3 flex justify-between px-4 ${index === 5 ? '' : 'border-b'}`}>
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
                </div>
            </div>
        </div>
    )
}