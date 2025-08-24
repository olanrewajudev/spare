 import VendorOrderTable from '~/components/vendor/VendorOrderTable'
import React, { useState } from 'react'


const Days = [
    "all",
    "processing",
    "delivered",
    "cancelled",
]


export default function VendorOrdersPage() {
    const [query, setQuery] = useState('all')

    return (
        <>
            <div className='w-11/12 lg:w-10/12 mx-auto'>
                <div className='grid grid-cols-1 lg:grid-cols-3 mt-10 gap-4'>
                    <div className='text-3xl font-bold col-span-2'>Orders</div>
                    <div className="w-full overflow-x-auto scrollsdown col-span-1">
                        <div className='w-fit'>
                            <div className='flex items-center font-medium border rounded-lg capitalize truncate'>
                                {Days.map((item, index) => (
                                    <div key={index}>
                                        <div className={`p-3 cursor-pointer ${index === 3 ? 'border-r-0 rounded-r-lg' : 'border-r'} ${index === 0 && 'rounded-l-lg'} ${query === item ? 'bg-black text-white' : 'text-zinc-700 '}`} onClick={() => setQuery(item)}>{item}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* =================   TABLE COMPONENT =============== */}
                <VendorOrderTable />
            </div>
        </>
    )
}