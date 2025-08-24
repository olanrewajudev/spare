 
import CompletedOrder from '~/components/admin/CompletedOrder';
import IncompletedOrder from '~/components/admin/IncompletedOrder';
import Logistics from '~/components/admin/Logistics';
import OrdersCard from '~/components/admin/OrdersCard'
import ModalLayout from '~/utils/ModalLayout';
import Imaged from '~/utils/Imaged'
import React, { Suspense, useEffect, useState } from 'react'
import { FaStar } from 'react-icons/fa6';
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { useQuery } from '@tanstack/react-query';
import { Apis, fetchUrl } from '~/services/Apis';
import { MenuItem } from '@mui/material';
import Forminput from '~/utils/Forminput';
import moment from 'moment';
import { ServiceRequestTimeLines } from '~/utils/pageUtils';
import SingleUserReview from '~/components/admin/SingleUserReview';
import MyOrders from '~/components/user/MyOrders';
import { useNavigate } from 'react-router';
import { NairaSign, OrdersCategory, Pags } from '~/utils/functions';
import ServiceStatus from '~/utils/ServiceStatus';
import { useSearchParams } from 'react-router';


function ComponentHeader({ total, name, cats }: any) {
    const router = useNavigate()
    const [forms, setForms] = useState(cats ?? '')


    function handleForms(e: { target: { value: any; }; }) {
        const value = e.target.value
        if (!value) return false
        setForms(value)
        router(`?tag=${value}`)
    }
    return (
        <div className="flex items-center justify-between w-full px-4">
            <div className="flex items-center gap-3 w-full ">
                <div className="text-[1.4rem]">{name}</div>
                <div className="p-2 bg-[#f9f5ff] text-[.7rem] rounded-full text-[#6941C6]">{total?.toLocaleString()} {name}
                </div>
            </div>
            <div className="flex items-center justify-end w-full text-sm gap-5">
                <Forminput
                    value={forms}
                    onChange={handleForms}
                    formtype="select">
                    {OrdersCategory.map((item, index) => (
                        <MenuItem key={index} value={item.value}>{item.title}</MenuItem>
                    ))}
                </Forminput>
                <div className='truncate'>See all</div>
            </div>
        </div>
    )
}


function SparepartOrders() {
    return (
        <>
            <div className='w-full mt-10'>
                <div className="w-11/12 mx-auto ">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <OrdersCard type={`Total Requests`} image={`/admin/cart.svg`} num={0} />
                        <OrdersCard type={`Completed Requests`} image={`/admin/xbox.svg`} num={0} />
                        <OrdersCard type={`Ongoing Requests`} image={`/admin/timer.svg`} num={0} />
                    </div>
                </div>

                <div className="mt-10 w-11/12 mx-auto">
                    <div className="w-full rounded-xl py-4 my-10 border">
                        <ComponentHeader name="Spare Parts" total={0} cats={OrdersCategory[0].value} />

                        <MyOrders />
                    </div>
                </div>
            </div>
        </>
    )
}

function MechanicServiceRequests() {
    const [screen, setScreen] = useState({ data: {}, status: false })
    const [stats, setStats] = useState({
        ongoing: 0,
        completed: 0,
        total: 0,
    })


    function close() {
        setScreen({ status: false, data: {} })
    }

    const { data, isLoading } = useQuery({
        queryKey: ['admin-view-all-mechanic-requests'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.marketplace.mechanic_service_request)
            const completed = response.results.filter((ele: { status: string; }) => ele.status === 'Completed')
            const unCompleted = response.results.filter((ele: { status: string; }) => ele.status !== 'Completed')
            setStats({
                completed: completed.length,
                ongoing: unCompleted.length,
                total: response.count
            })
            return response
        }
    })


    if (isLoading) return <div>Loading...</div>

    function ViewDataModal({ dataValue, close }: { dataValue: any; close: () => void }) {
        const { data, isLoading } = useQuery({
            queryKey: ['get-towing-service-request-reviews'],
            queryFn: async () => {
                const response = await fetchUrl(`${Apis.marketplace.mechanic_service_request}${dataValue?.id}/review-details/`)
                return response
            }
        })

        return (
            <ModalLayout closeview={close}>
                <div className="flex w-full items-center justify-center  ">
                    <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full  mx-auto">
                        <div className={`w-full  gap-10 grid grid-cols-1 lg:grid-cols-2`}>
                            <div className="mb-10 lg:mb-0">
                                <div className="flex items-center gap-3">
                                    <Imaged onClick={close} className='cursor-pointer' src={`/admin/arrow-bk.svg`} width={24} height={24} />
                                    <div className="">{dataValue?.car_issue}</div>
                                </div>

                                <div className="mt-5 flex items-start gap-3">
                                    <div className="text-[2rem] font-bold">{NairaSign}{dataValue?.total_fee?.toLocaleString()}</div>
                                    {ServiceStatus(dataValue.status)}
                                </div>

                                <div className="mt-5 flex items-center gap-4">
                                    <div className="">Mechanic: {dataValue?.mechanic_detials?.name}</div>
                                    <div className="flex items-center gap-2">
                                        <div className="border h-10 border-gray-200"></div>
                                        <div className=""> {moment(dataValue?.created_at).format('DD MMM YYYY')} </div>
                                        <div className="flex">
                                            {new Array(5).fill(0).map((item, i) => (
                                                <FaStar className='text-orange-400' key={i} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5">{dataValue?.vehicle_year} {dataValue?.vehicle_model} {dataValue?.vehicle_make}</div>
                                <div className="mt-5">{dataValue?.service_address}</div>


                                <div className="mt-6 w-full border rounded-xl py-3 px-5">
                                    <div className="">Service Timeline</div>
                                    <div className="">
                                        <div className="pt-10 pb-5">
                                            {ServiceRequestTimeLines.map((item, index) => {
                                                const findStatus = ServiceRequestTimeLines.findIndex((ele, i) => ele.title?.includes(dataValue?.status?.toLowerCase()))

                                                console.log(findStatus, 'finding status')
                                                return (
                                                    <div className="relative" key={index}>
                                                        <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                        {index !== ServiceRequestTimeLines.indexOf(ServiceRequestTimeLines[ServiceRequestTimeLines.length - 1]) && (
                                                            <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>
                                                        )}
                                                        <div className="flex items-center gap-5 pb-10">
                                                            <Imaged src={item.title?.includes(dataValue.status?.toLowerCase()) ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} width={25} height={100} alt="NSpare" />
                                                            <div className="flex w-full items-center gap-5">
                                                                <div className="w-3/4 text-sm">{item.content}</div>
                                                                <div className="text-slate-500 text-xs text-right"></div>
                                                                {/* <div className="text-slate-500 text-xs text-right">{item.date}</div> */}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="">
                                <div className="w-full">
                                    {dataValue?.vehicle_documents?.length > 0 && <div className="relative w-full h-[22rem] lg:h-[20rem]">
                                        <Imaged fill src={`${dataValue?.vehicle_documents[0]}`} className="object-cover rounded-xl" />
                                    </div>}
                                    <hr className='my-4' />
                                    {isLoading && <div className="text-center">Loading reviews...</div>}

                                    {(!isLoading && data?.length > 0) && <>
                                        <div className="mr-2 font-bold">Customer review</div>
                                        {data?.map((ele: { author: string; rating: number; review: string; }, i: number) => (
                                            <SingleUserReview key={i} ele={ele} />
                                        ))}
                                        <hr className='mt-3' />
                                    </>}
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </ModalLayout>
        )
    }
    return (
        <>
            <div className='w-full mt-10'>
                <div className="w-11/12 mx-auto ">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <OrdersCard type={`Total Requests`} image={`/admin/cart.svg`} num={stats?.total} />
                        <OrdersCard type={`Completed Requests`} image={`/admin/xbox.svg`} num={stats?.completed} />
                        <OrdersCard type={`Ongoing Requests`} image={`/admin/timer.svg`} num={stats?.ongoing} />
                    </div>
                </div>

                <div className="mt-10 w-11/12 mx-auto">
                    <div className="w-full rounded-xl py-4 my-10 border">
                        <ComponentHeader name="Mechanic Requests" total={data?.count} cats={OrdersCategory[2].value} />

                        <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                            <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                                    <tr className='w-full border'>
                                        <th scope="col" className="px-4 py-3 truncate ">
                                            <div className="flex items-center gap-3">
                                                <Imaged src={`/admin/checkbox.svg`} width={24} height={24} alt='NSpare' />
                                                <div className="checkbox-all-search font-light " >Mechanic</div>
                                            </div>

                                        </th>
                                        <th scope="col" className=" px-6 py-3 truncate">
                                            <div className="">Price</div>
                                        </th>
                                        <th scope="col" className="px-6  py-3 truncate">
                                            Status
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Vehicle Issue
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Date
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Tracking Number
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.results?.map((item: any, i: number) => {
                                        const isEven = i % 2 === 0;
                                        return (
                                            <tr key={i}
                                                onClick={() => setScreen({ data: item, status: true })}
                                                className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                                <td className="px-4 py-4 truncate">
                                                    <div className="flex items-center gap-3 w-full">
                                                        <div className="flex items-center gap-3">
                                                            <div className="relative size-10">
                                                                <Imaged fill src={item?.mechanic_detials?.profile_image} className="w-full h-full object-cover rounded-full" />
                                                            </div>
                                                            <div className="">{item?.mechanic_detials?.name}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td scope="row" className="truncate px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                                    {NairaSign}{item?.total_fee?.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {ServiceStatus(item.status)}
                                                </td>

                                                <td className="px-4 py-4 truncate text-sm">
                                                    {item?.car_issue?.slice(0, 30)}...
                                                </td>
                                                <td className="px-4 py-4 truncate text-sm">
                                                    {moment(item?.created_at).format('DD MMM YYYY hh:mm a')}
                                                </td>
                                                <td className="px-4 py-4 truncate text-sm">
                                                    {item.id}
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
            </div>
            {screen.status && <ViewDataModal dataValue={screen.data} close={close} />}
        </>
    )
}

function TowingServiceRequests() {
    const [screen, setScreen] = useState({ data: {}, status: false })
    const [stats, setStats] = useState({
        ongoing: 0,
        completed: 0,
        total: 0,
    })


    function close() {
        setScreen({ status: false, data: {} })
    }

    const { data, isLoading } = useQuery({
        queryKey: ['admin-view-all-mechanic-requests'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.marketplace.towing_service_request)
            const completed = response.results.filter((ele: { status: string; }) => ele.status === 'Completed')
            const unCompleted = response.results.filter((ele: { status: string; }) => ele.status !== 'Completed')
            setStats({
                completed: completed.length,
                ongoing: unCompleted.length,
                total: response.count
            })
            return response
        }
    })


    if (isLoading) return <div>Loading...</div>
    function ViewDataModal({ dataValue, close }: { dataValue: any; close: () => void }) {
        const { data, isLoading } = useQuery({
            queryKey: ['get-towing-service-request-reviews'],
            queryFn: async () => {
                const response = await fetchUrl(`${Apis.marketplace.towing_service_request}${dataValue?.id}/review-details/`)
                return response
            }
        })
        return (
            <ModalLayout closeview={close}>
                <div className="flex w-full items-center justify-center  ">
                    <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full  mx-auto">
                        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 ">
                            <div className="mb-10 lg:mb-0">
                                <div className="flex items-center gap-3">
                                    <Imaged onClick={close} className='cursor-pointer' src={`/admin/arrow-bk.svg`} width={24} height={24} />
                                    <div className="">{dataValue?.car_issue}</div>
                                </div>

                                <div className="mt-5 flex items-start gap-3">
                                    <div className="text-[2rem] font-bold">{NairaSign}{dataValue?.total_fee?.toLocaleString()}</div>
                                    {ServiceStatus(dataValue.status)}
                                </div>

                                <div className="mt-5 flex items-center gap-4">
                                    <div className="">Mechanic: {dataValue?.towing_profile_data?.name}</div>
                                    <div className="flex items-center gap-2">
                                        <div className="border h-10 border-gray-200"></div>
                                        <div className="!text-sm"> {moment(dataValue?.created_at).format('DD MMM YYYY')} </div>
                                        <div className="flex">
                                            {new Array(5).fill(0).map((item, i) => (
                                                <FaStar className='text-orange-400' key={i} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5">{dataValue?.vehicle_year} {dataValue?.vehicle_model} {dataValue?.vehicle_make}</div>
                                <div className="mt-5">{dataValue?.service_address}</div>


                                <div className="mt-6 w-full border rounded-xl py-3 px-5">
                                    <div className="">Service Timeline</div>
                                    <div className="">
                                        <div className="pt-10 pb-5">
                                            {ServiceRequestTimeLines.map((item, index) => {
                                                const findStatus = ServiceRequestTimeLines.findIndex((ele, i) => ele.title?.includes(dataValue?.status?.toLowerCase()))
                                                return (
                                                    <div className="relative" key={index}>
                                                        <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                        {index !== ServiceRequestTimeLines.indexOf(ServiceRequestTimeLines[ServiceRequestTimeLines.length - 1]) && (
                                                            <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>
                                                        )}
                                                        <div className="flex items-center gap-5 pb-10">
                                                            <Imaged src={item.title?.includes(dataValue.status?.toLowerCase()) ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} width={25} height={100} alt="NSpare" />
                                                            <div className="flex w-full items-center gap-5">
                                                                <div className="w-3/4 text-sm">{item.content}</div>
                                                                <div className="text-slate-500 text-xs text-right"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="">
                                <div className="w-full">
                                    {dataValue?.vehicle_documents?.length > 0 && <div className="relative w-full h-[22rem] lg:h-[20rem]">
                                        <Imaged fill src={`${dataValue?.vehicle_documents[0]}`} className="object-cover rounded-xl" />
                                    </div>}
                                    <hr className='my-4' />
                                    {isLoading && <div className="text-center">Loading reviews...</div>}

                                    {(!isLoading && data?.length > 0) && <>
                                        <div className="mr-2 font-bold">Customer review</div>
                                        {data?.map((ele: { author: string; rating: number; review: string; }, i: React.Key | null | undefined) => (
                                            <SingleUserReview key={i} ele={ele} />
                                        ))}
                                        <hr className='mt-3' />
                                    </>}
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </ModalLayout>
        )
    }
    return (
        <>
            <div className='w-full mt-10'>
                <div className="w-11/12 mx-auto ">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <OrdersCard type={`Total Requests`} image={`/admin/cart.svg`} num={stats?.total} />
                        <OrdersCard type={`Completed Requests`} image={`/admin/xbox.svg`} num={stats?.completed} />
                        <OrdersCard type={`Ongoing Requests`} image={`/admin/timer.svg`} num={stats?.ongoing} />
                    </div>
                </div>

                <div className="mt-10 w-11/12 mx-auto">
                    <div className="w-full rounded-xl py-4 my-10 border">
                        <ComponentHeader name="Towing Requests" total={data?.count} cats={OrdersCategory[1].value} />

                        <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                            <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                                    <tr className='w-full border'>
                                        <th scope="col" className="px-4 py-3 truncate ">
                                            <div className="flex items-center gap-3">
                                                <Imaged src={`/admin/checkbox.svg`} width={24} height={24} alt='NSpare' />
                                                <div className="checkbox-all-search font-light " >Towing Profile</div>
                                            </div>

                                        </th>
                                        <th scope="col" className=" px-6 py-3 truncate">
                                            <div className="">Price</div>
                                        </th>
                                        <th scope="col" className="px-6  py-3 truncate">
                                            Status
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Vehicle Issue
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Date
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Tracking Number
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.results?.map((item: any, i: number) => {
                                        const isEven = i % 2 === 0;
                                        return (
                                            <tr key={i}
                                                onClick={() => setScreen({ data: item, status: true })}
                                                className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                                <td className="px-4 py-4 truncate">
                                                    <div className="flex items-center gap-3 w-full">
                                                        <div className="flex items-center gap-3">
                                                            <div className="relative size-10">
                                                                <Imaged fill src={item?.towing_profile_data?.profile_image} className="w-full h-full object-cover rounded-full" />
                                                            </div>
                                                            <div className="">{item?.towing_profile_data?.name}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td scope="row" className="truncate px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                                    {NairaSign}{item?.total_fee?.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {ServiceStatus(item.status)}
                                                </td>

                                                <td className="px-4 py-4 truncate text-sm">
                                                    {item?.car_issue?.slice(0, 30)}...
                                                </td>
                                                <td className="px-4 py-4 truncate text-sm">
                                                    {moment(item?.created_at).format('DD MMM YYYY hh:mm a')}
                                                </td>
                                                <td className="px-4 py-4 truncate text-sm">
                                                    {item.id}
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
            </div>
            {screen.status && <ViewDataModal dataValue={screen.data} close={close} />}
        </>
    )
}

const OrderServicesPage = () => {
    const [searchParams] = useSearchParams();
    const search = searchParams.get('tag')
    return (
        <Suspense>
            {(search === OrdersCategory[0].value || !search) && <SparepartOrders />}
            {search === OrdersCategory[1].value && <TowingServiceRequests />}
            {search === OrdersCategory[2].value && <MechanicServiceRequests />}
        </Suspense>
    )
}

export default OrderServicesPage