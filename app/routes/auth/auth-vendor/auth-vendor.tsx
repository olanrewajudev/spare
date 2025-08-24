 import React, { useState } from 'react'
import { SlMagnifier } from 'react-icons/sl'
import { IoArrowForward, IoArrowUpSharp } from "react-icons/io5";
import Imaged from '~/utils/Imaged';
import { useSelector } from 'react-redux';
import VendorOrderTable from '~/components/vendor/VendorOrderTable';
import type { RootState } from '~/lib/store';


const Days = [
    "All",
    "Today",
    "This week",
    "Last 3 months",
    "Last 6 months",
    "This year",
]

export default function Overview() {
    const [query, setQuery] = useState('This year')
    const { profile } = useSelector((state: RootState) => state.data)

    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className="grid grid-cols-1 lg:grid-cols-5  self-start my-10">
                <div className="lg:col-span-4">
                    <div className="text-3xl mb-3">Welcome back, {profile.first_name} {profile.last_name}</div>
                    <div className="text-zinc-500">Track and manage your orders and inventory</div>
                </div>
                <div className="">
                    <div className="flex items-center border border-slate-400 rounded-lg px-2 py-2.5 gap-2">
                        <SlMagnifier />
                        <input type="text" className='bg-traNSparent w-full outline-none border-none' placeholder='Search' />
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4'>
                <div className='text-3xl font-bold'>Sales trend</div>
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
            <div className='mt-10 flex flex-col gap-2'>
                <div className='grid grid-cols-1 lg:grid-cols-2'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                        <div className='py-3 pl-3 pr-24 border border-zinc-300 rounded-lg flex flex-col gap-1 truncate'>
                            <div className='text-zinc-500'>Total sales</div>
                            <div className='text-2xl font-bold'>700,000,000</div>
                            <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                                <IoArrowUpSharp />
                                <div>20.91% from last year</div>
                            </div>
                        </div>
                        <div className='py-3 pl-3 pr-24 border border-zinc-300 rounded-lg flex flex-col gap-1 truncate'>
                            <div className='text-zinc-500'>Total orders</div>
                            <div className='text-2xl font-bold'>2,098</div>
                            <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                                <IoArrowUpSharp />
                                <div>20.91% from last year</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='relative w-full h-60'>
                    <Imaged src="/authvendor/chart.svg"/>
                </div>
            </div>

            <div className="flex items-center justify-between mt-10">
                <div className="text-3xl font-bold">Recent orders </div>
                <div className="flex items-center gap-2 text-purple font-medium">
                    <div>All orders</div>
                    <IoArrowForward />
                </div>
            </div>

            {/* =================   TABLE COMPONENT =============== */}
            <VendorOrderTable />
        </div>
    )
}