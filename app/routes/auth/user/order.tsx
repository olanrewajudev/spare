
import MyOrders from '~/components/user/MyOrders'
import React from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'

export const Pags = [
    "1", "2", "...", "9", "10"
]


export default function UserOrders() {

    return (
        <>
            <div className='w-11/12 lg:w-10/12 mx-auto mt-20'>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-10">
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Total Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-semibold my-5">14</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Completed Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-semibold my-5">31</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Ongoing Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-semibold my-5">31</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                </div>
                {/* =================   TABLE COMPONENT =============== */}
                <MyOrders />

            </div>
        </>
    )
}
