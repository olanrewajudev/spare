import React, { useState } from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5'
import { SlMagnifier } from 'react-icons/sl'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { Apis, fetchUrl } from '~/services/Apis'
import DashboardModal from '~/components/towing/DashboardModal'
import Imaged from '~/utils/Imaged'
import Walletcard from '~/components/user/Walletcard'
import { NairaSign } from '~/utils/functions'
import ServiceStatus from '~/utils/ServiceStatus'


const TableHeaders = [
    "Order no",
    "Date",
    "Status",
    "Customer",
    "Service type",
    ""
]

const Pags = [
    "1", "2", "...", "9", "10"
]



export default function Dashboard() {
    const [view, setView] = useState({status: false, data: {}})
    const {profile} = useSelector((state: RootState) => state.data)

    const { data, isLoading } = useQuery({
        queryKey: ['auth-user_towing_orders-appointments-home'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.towing_service.appointments)
            const response3 = await fetchUrl(Apis.finance.my_wallet)
            const response4 = await fetchUrl(Apis.finance.wallet_bank_account)
            const response2 = await fetchUrl(Apis.towing_service.appointments_booking_insights)

            // get upcoming appointment 
            const upcoming = response.results.find((appointment: any) => appointment.status === 'Pending')
            return {
                all: response,
                insight: response2,
                wallet: response3,
                bank: response4.count > 0 ? response4.results[0] : false,
                upcoming: upcoming,
            }
        }
    })

    if (isLoading) return (
        <div>Loadig...</div>
    )

    return (
        <>
            {view.status && <DashboardModal
            single={view.data}
                closeView={() => setView({status: false, data: {}})}
            />}
            <div className='w-11/12 lg:w-10/12 mx-auto'>
                <div className="grid grid-cols-1 lg:grid-cols-5  self-start my-10">
                    <div className="lg:col-span-4">
                        <div className="text-3xl mb-5 font-medium">Welcome back, {profile?.first_name} {profile?.last_name}</div>
                        <div className="text-zinc-500">Track and manage your services</div>
                    </div>
                    <div className="">
                        <div className="flex items-center border border-slate-400 rounded-lg px-2 py-2.5 gap-2">
                            <SlMagnifier />
                            <input type="text" className='bg-traNSparent w-full outline-none border-none' placeholder='Search' />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-7 gap-5">
                    <div className='relative w-full h-[10rem] lg:h-full flex items-center justify-center lg:col-span-2'>
                        <Imaged src="/authtowing/Ring.svg"/>
                        <div className='flex flex-col gap-2 items-center'>
                            <div className='text-[0.65rem] text-zinc-600 font-[500]'>Your total revenue</div>
                            <div className='text-xl font-[600]'>{NairaSign}{data?.insight?.revenue?.overall_total?.toLocaleString() ?? 0}</div>
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                    <Walletcard data={data} />
                    </div>
                    <div className="shad px-6 py-8 rounded-lg lg:col-span-3">
                        <div className="flex items-center justify-between">
                            <div className="">Completed towing service orders</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="text-3xl font-semibold my-5">{data?.insight?.completed_bookings?.overall_total?.toLocaleString() ?? 0}</div>
                        {/* <div className="text-sm">since Jan 2024</div> */}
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

                        <div className="border relative overflow-x-auto shadow-none sm:rounded-lg">
                            <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
                                    <tr>
                                        {TableHeaders.map((item, index) => (
                                            <th key={index} scope="col" className="px-6 py-3">
                                                <div className="flex items-center gap-2 truncate text-sm">
                                                    {index < 1 && <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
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
                                            <tr key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b text-sm cursor-pointer `}>
                                                <td className="w-4 p-4 ">
                                                    <div className="flex items-center gap-3">
                                                        <div><div className="size-5 rounded-md border border-zinc-400"></div></div>
                                                        <div className="checkbox-all-search text-sm truncate" >{item?.id?.slice(0, 20)}...</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 truncate"> {moment(item?.created_at).format('MMM Do, YYYY')} </td>
                                                <td className="px-6 py-4 truncate">
                                                    {ServiceStatus(item.status)}
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    <div className="flex items-center gap-2">
                                                        <div className="relative size-12"> <Imaged className="object-cover rounded-full"src={item?.car_owner?.profile_image} /> </div>
                                                        <div className="">
                                                            <div className="">{item?.car_owner?.full_name}</div>
                                                            <div className="">{item?.vehicle_make} {item.vehicle_year}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 truncate">Regular towing</td>
                                                <td 
                                                onClick={() => setView({status: true, data: item})}
                                                className="px-6 py-4 truncate text-purple capitalize cursor-pointer">View more</td>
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
                </div>
            </div>
        </>
    )
}