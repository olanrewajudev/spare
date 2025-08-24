
import React, { useState } from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5'
import { FaAngleDown } from "react-icons/fa6";
import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router';
import { Apis, fetchUrl } from '~/services/Apis';
import OrderModal from '~/components/towing/OrderModal';
import moment from 'moment';
import ServiceStatus from '~/utils/ServiceStatus';
import { NairaSign } from '~/utils/functions';

const TableHeaders = [
    "Customer name",
    "Price",
    "Status",
    "Destination",
    "Date",
    "Tracking Number",
    "",
]

const Pags = [
    "1", "2", "...", "9", "10"
]


export default function TowingOrdersPage() {
    const [view, setView] = useState({status: false, data: {}})
    const navigate = useNavigate()

    const { data, isLoading } = useQuery({
        queryKey: ['auth-user_towing_orders-appointments'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.towing_service.appointments)
            const response2 = await fetchUrl(Apis.towing_service.appointments_booking_insights)
            // get upcoming appointment 
            const upcoming = response.results.find((appointment: any) => appointment.status === 'Pending')
            return {
                all: response,
                insight: response2,
                upcoming,
            }
        }
    })

    if (isLoading) return (
        <div>Loadig...</div>
    )

    return (

        <>
            {view.status && <OrderModal
            data={view.data}
                closeView={() => setView({status: false, data: {}})}
            />}
            <div className='w-11/12 lg:w-10/12 mx-auto mt-20'>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-10">
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Total Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-medium my-5">{data?.all?.count ?? 0}</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Completed Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-medium my-5">{data?.insight?.completed_bookings?.overall_total?.toLocaleString() ?? 0}</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                    <div className="shad px-6 py-8 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div className="">Ongoing Orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-medium my-5">{data?.insight?.bookings_status_count?.ongoig?.toLocaleString() ?? 0}</div>
                        <div className="text-sm">since Jan 2024</div>
                    </div>
                </div>
               {data?.upcoming && <div className="mt-10">
                    <div className="bg-primary-light text-primary text-sm w-fit py-2 rounded-lg px-5 font-light">
                        <span className="text-primary font-medium">Upcoming Appointment:</span> {data?.upcoming?.vehicle_make} {data?.upcoming?.vehicle_model} {data?.upcoming?.vehicle_year} {data?.upcoming?.service_address} | {moment(data?.upcoming?.service_address).format('MMM DD, YYYY | hha')}
                        {/* <span className="text-primary font-medium">Upcoming Appointment:</span> Flat-bed tow of a Toyota Camry 2021 at Chinese Village, Ojota, Lagos | Apr 12, 2024 | 3pm */}
                    </div>
                </div>}

                {/* =================   TABLE COMPONENT =============== */}
                <div className="my-10">
                    <div className="shad rounded-lg">
                        <div className="flex items-center justify-between p-5">
                            <div className="text-xl ">Regular towing <span className="bg-primary-light text-xs text-primary py-1.5 px-1 rounded-md ml-3">100 orders</span> </div>
                            <div className='flex gap-3 items-center'>
                                <div className='w-fit h-fit border rounded-lg text-sm p-2 flex items-center gap-2'>
                                    <div >Regular towing</div>
                                    <FaAngleDown className=' text-lg' />
                                </div>
                                <div className=""> <Link to="">See all</Link> </div>
                            </div>
                        </div>

                        <div className="border relative overflow-x-auto shadow-none sm:rounded-lg">
                            <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
                                    <tr>
                                        {TableHeaders.map((item, index) => (
                                            <th key={index} scope="col" className="px-6 py-3">
                                                <div className="flex items-center gap-2 truncate text-sm">
                                                    {index < 1 && <div><div className="size-5 rounded-md border border-zinc-400"></div></div> }
                                                    {item}
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.all?.results?.map((item: any, i: any) => {
                                        const isEven = i % 2 === 0;
                                        return (
                                            <tr 
                                            // onClick={() => setView({status: true, data: item})}
                                            onClick={() => navigate(`/auth_towing/orders/overview/${item.id}`)}
                                            key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b text-sm cursor-pointer `}>
                                                <td className="w-4 p-4 ">
                                                    <div className="flex items-center gap-3">
                                                        <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>
                                                        <div className="checkbox-all-search text-sm" >Customer Name</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 truncate"> {NairaSign}{item?.total_fee} </td>
                                                <td className="px-6 py-4 truncate">
                                                    {ServiceStatus(item.status)}
                                                </td>
                                                <td className="px-6 py-4 truncate"> {item?.service_address} </td>
                                                <td className="px-6 py-4 truncate"> {moment(item?.created_at).format('DDD MMM YYYY')} </td>
                                                <td className="px-6 py-4 truncate">{item?.id}</td>
                                                <td className="px-6 py-4 truncate text-purple">View more</td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                            <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                                <IoArrowBack className='mt-1' /> <div className="">previous</div>
                            </div>
                            <div className="flex item-center gap-3">
                                {Pags.map((item, index) => (
                                    <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-medium' : ''}`}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                            <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                                <div className="">next</div> <IoArrowForward className='mt-1' />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}