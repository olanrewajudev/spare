import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { FaEllipsisVertical } from "react-icons/fa6"
import { IoArrowBack, IoArrowForward } from "react-icons/io5"
import { SlEye, SlMagnifier } from "react-icons/sl"
import { useSelector } from "react-redux"
import { Link } from "react-router"
import MyOrders from "~/components/user/MyOrders"
import ServiceModal from "~/components/user/ServiceModal"
import type { RootState } from "~/lib/store"
import { Apis, fetchUrl } from "~/services/Apis"
import { NairaSign } from "~/utils/functions"
import Imaged from "~/utils/Imaged"
import ServiceStatus from "~/utils/ServiceStatus"

const TableHeaders = [
    "Services",
    "",
    "",
    "",
    "Price",
    "Mechanic",
    "Status",
    "",
]


const Pags = [
    "1", "2", "3", "...", "8", "9", "10"
]


function Dashboard() {
    const {profile} = useSelector((state: RootState) => state.data)

    const [view, setView] = useState({status: false, data: {}})

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['auth-user-dashboard-page'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.finance.my_wallet)
            const response2 = await fetchUrl(Apis.finance.wallet_bank_account)
            return {
                wallet: response,
                bank: response2.count > 0 ? response2.results[0] : false,
            }
        }
    })

    const services = useQuery({
        queryKey: ['auth-user-dashboard-page-mechanic-appointments'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.marketplace.mechanic_service_request)
            return response
        }
    })
    return (
        <>
        {view.status && <ServiceModal
        closeView={() => setView({status: false, data: {}})}
        service={view.data}
        />}
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className="grid grid-cols-1 lg:grid-cols-2 my-10">
                <div className="">
                    <div className="text-3xl mb-5">Welcome back, {profile?.first_name} {profile?.last_name}</div>
                    <div className="text-zinc-500">Track and manage your mechanic services and spare parts orders.</div>
                </div>
                <div className="grid grid-cols-2 gap-5 self-start">
                    <div className="flex items-center border border-slate-400 rounded-lg px-2 py-2.5 gap-2">
                        <SlMagnifier />
                        <input type="text" className='bg-traNSparent w-full outline-none border-none' placeholder='Search' />
                    </div>
                    <div className="flex items-center justify-center gap-1 border border-slate-400 rounded-lg px-2 py-2.5">
                        <Imaged src="/user/ic.svg" alt="NSpare" width={20} height={20} />
                        <div className="">Toyota Camry 2024</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                <div className="bg-primary px-4 py-6 rounded-2xl">
                    <div className="flex items-center justify-between">
                        <Imaged src="/user/ic2.svg" width={100} height={100} alt="NSpare" />
                        <Imaged src="/user/ic1.svg" width={20} height={100} alt="NSpare" />
                    </div>
                    <div className="flex text-white gap-10 my-5">
                        <div className="italic text-4xl font-semibold">{NairaSign}{parseFloat(data?.wallet?.balance ?? 0)?.toLocaleString()}</div>
                        <SlEye className='mt-2' />
                    </div>
                    <div className="flex items-center gap-10 text-white text-sm">
                        <div className="">{data?.bank?.account_name}</div>
                        <div className="">*******{data?.bank?.account_number?.slice(-4)}</div>
                    </div>
                </div>
                <div className="shad px-6 py-8 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div className="">Car Services</div>
                        <div className=""> <FaEllipsisVertical /> </div>
                    </div>
                    <div className="text-3xl font-semibold my-5">14</div>
                    <div className="text-sm">since Jan 2024</div>
                </div>
                <div className="shad px-6 py-8 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div className="">Spare parts orders</div>
                        <div className=""> <FaEllipsisVertical /> </div>
                    </div>
                    <div className="text-3xl font-semibold my-5">31</div>
                    <div className="text-sm">since Jan 2024</div>
                </div>
            </div>
            <div className="my-10">
                <div className="bg-primary-light text-primary text-sm w-fit py-2 rounded-lg px-5 font-light">
                    <span className="text-primary font-medium">Upcoming Appointment:</span> Car maintenance at Autotech Solutions | Apr 12, 2024 | 3pm
                </div>
            </div>

            {/* =====================  actual services table component ============================== */}

            <div className="my-10">
                <div className="shad rounded-lg">
                    <div className="border relative overflow-x-auto scrollsdown shadow-none sm:rounded-lg">
                    <div className="flex items-center justify-between p-3">
                        <div className="text-xl">Services <span className="bg-primary-light text-xs text-primary py-1.5 px-1 rounded-md ml-3">{services?.data?.count} service{services?.data?.count === 1 ? '' : 's'}</span> </div>
                        <div className=""> <Link to="">See all</Link> </div>
                    </div>
                        <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                            <thead className="text-sm text-left  text-gray-600  capitalize bg-slate-200">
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
                                {services?.data?.results?.map((item: any, i: any) => {
                                    const isEven = i % 2 === 0;
                                    return (
                                        <tr key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b text-sm `}>
                                            <td className="w-4 p-4 ">
                                                <div className="flex items-center gap-3">
                                                    <div><div className="size-5 rounded-md border border-zinc-400"></div></div>
                                                    <div className="checkbox-all-search text-sm truncate" >{item?.car_issue?.slice(0, 30)}...</div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 truncate"> </td>
                                            <td className="px-6 py-4 truncate"> </td>
                                            <td className="px-6 py-4 truncate"> </td>
                                            <td className="px-6 py-4 truncate"> {item?.total_fee?.toLocaleString()} </td>
                                            <td className="px-6 py-4 truncate"> {item?.mechanic_detials?.name} </td>
                                            <td className="px-6 py-4 truncate">
                                                {ServiceStatus(item.status)}
                                            </td>
                                            <td
                                                onClick={() => setView({ status: true, data: item })}
                                                className="px-6 py-4 truncate text-purple capitalize cursor-pointer">View more</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center justify-between w-11/12 mx-auto py-3 text-xs">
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

            {/* =================   TABLE COMPONENT =============== */}
            <MyOrders />
        </div>
        </>
    )
}

export default Dashboard