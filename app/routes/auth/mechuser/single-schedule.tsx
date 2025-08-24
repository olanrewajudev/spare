import CarRequests from '~/components/mechanic/CarRequests'
import ServiceComponent from '~/components/mechanic/ServiceComponent'
import { Apis, fetchUrl, postUrl } from '~/services/Apis'
import Forminput from '~/utils/Forminput'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { ServiceRequestTimeLines } from '~/utils/pageUtils'
import { MenuItem } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { Image } from 'antd'
import moment from 'moment'
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router'

export default function MechanicScheduleIndividualPage() {
    const paramsData = useParams()
    const navigate = useNavigate()
    const [views, setViews] = useState(1)
    const [form, setForm] = useState()
    const [statusIndex, setStatusIndex] = useState(0)
    const [loading, setLoading] = useState(false)
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['authmechanic/schedule_individual'],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.mechanics.appointments}/${paramsData.id}`)
            setForm(response.status)
            const getIndex = ServiceRequestTimeLines.findIndex(ele => ele.title === response.status)
            setStatusIndex(getIndex)
            let service = {}
            if (response.service) {
                service = await fetchUrl(`${Apis.mechanics.services}/${response.service}?mechanic`)
            }
            return {
                ...response,
                service_data: service
            }
        }
    })

    function handleBack() {
        navigate('')
    }

    async function HandleTimelineChange(val: React.SetStateAction<undefined>) {
        setForm(val)
        if (!val) return false
        if (val === data.status) return false
        try {
            setLoading(true)
            const formData = {
                status: val
            }
            await postUrl(`${Apis.mechanics.appointments}${paramsData.id}/change-timeline-status/`, formData)
            Swals('Request Submitted', 'Appointment status successfully updated, your customer will be notified of this change', 'success')
            return refetch()
        } catch (error) {
            Swals('Request Failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    if (isLoading) return (
        <div className='my-20 text-center text-primary'>Loading Data...</div>
    )

    return (
        <div>

            <div className="w-11/12 mx-auto">
                <div className='w-fit'>
                    <button className="flex items-center gap-2" onClick={handleBack}>
                        <Imaged className="cursor-pointer" src={`/mechuser/arrow-bk.svg`} alt='NSpare' width={18} height={28} />
                        Back
                    </button>
                </div>
                <div className="border w-full rounded-md mt-6 px-3 py-4">
                    <div className="">
                        <div className="font-bold mb-2 text-sm md:text-base">ID {data?.id}</div>
                        <div className="text-sm md:text-base">Booking placed on {moment(data?.created_at).format('MMMM, DD YYYY')} {moment(data?.created_at).format('hh:mm a')}</div>

                        <hr className='my-5' />

                        <div className=" mb-5 text-[1rem]">Customer Information</div>
                        <div className="mt-2  w-full  rounded-xl">
                            <CarRequests buttons={false}data={data} images={false}  />

                        </div>
                        <hr className='my-5' />
                        <div className="">Request status</div>

                        <div className="grid grid-cols-1 lg:grid-cols-6">
                            <div className="col-span-4">
                                <div className="md:flex mt-4 items-start gap-4">
                                    <div className="flex md:items-center flex-col gap-2 flex-1">
                                        <div className="text-semibold">Booking Status</div>
                                        <div className=" border border-zinc-500 items-center px-3 py-3.5 w-full rounded-md">
                                            <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#fffaeb]">
                                                <Imaged src={`/mechuser/orange-dot.svg`} width={6} height={6} alt='NSpare' />
                                                <div className="text-[#dca57f] text-sm ">{data?.status}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex md:items-center flex-col gap-2 my-4 md:my-0 flex-1">
                                        <div className="text-semibold">Payment Status</div>
                                        <div className=" border border-zinc-500 items-center px-3 py-3.5 w-full rounded-md">
                                            <div className="flex items-center justify-center gap-1 px-2 py-1 rounded-full bg-[#eff8ff]">
                                                <Imaged src={`/mechuser/blue-dot.svg`} width={6} height={6} alt='NSpare' />
                                                <div className="text-blue-600 text-sm ">{data?.payment_status}</div>
                                            </div>
                                        </div>
                                    </div>
                                    {statusIndex >= 2 && <div className="flex md:items-center flex-col gap-2 my-4 md:my-0 flex-1">
                                        <div className="text-semibold">Order Status</div>
                                        <div className="w-full">
                                            <Forminput value={form} onChange={(e) => HandleTimelineChange(e.target.value)} formtype="select">
                                                {ServiceRequestTimeLines.map((item, index) => (
                                                    item.stat === true && <MenuItem disabled={(index > (statusIndex + 1) || index < (statusIndex + 1)) ? true : false} key={index} value={item.title}>{item.custom}</MenuItem>
                                                ))}
                                            </Forminput>
                                        </div>
                                    </div>}
                                    {/* <div className="flex items-start flex-col gap-2">
                                <div className="flex items-center gap-1">
                                    <div className="text-semibold">Service charge:</div>
                                    <div className="mechcol">{NairaSign}{data?.service_charge?.toLocaleString()}</div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="text-semibold">To send service charge</div>
                                    <div className="text-[#9E77ED]">proceed to Accept booking</div>
                                </div>
                            </div> */}
                                </div>
                                <div className="lg:col-span-3"></div>
                            </div>
                        </div>
                        {loading && <div className="text-sm mt-3 animate-pulse">Process your request, do hold on...</div>}
                        <div className="mt-6">Service charge:</div>
                        <div className="mt-4 md:w-[60%] bg-[#fcfaff] rounded-sm ">
                            <ServiceComponent title={'Type of service:'} desc={data?.service_data?.category} />
                            <ServiceComponent title={'Service Charge:'} desc={`${NairaSign}${data?.service_charge?.toLocaleString()}`} />
                            <ServiceComponent title={'Transport Fee:'} desc={`${NairaSign}${!data?.transport_fee ? 0 : data?.transport_fee?.toLocaleString()}`} />
                            <ServiceComponent title={'Spare Parts:'} desc={`---`} />
                            {/* <ServiceComponent title={'Spare Parts:'} desc={`2 brake pads ( ₦16,450 - ₦8,225/unit) `} /> */}
                            <ServiceComponent title={'Total Payments:'} desc={`${NairaSign}${data?.total_fee?.toLocaleString()}`} />
                        </div>
                    </div>
                    <hr className='my-6' />
                    <div className="w-full flex items-start flex-col gap-4 ">
                        <div className="">Booking summay</div>
                        <div className="flex items-center gap-2">
                            <div className="uppercase">attached files:</div>
                            {data?.vehicle_documents?.length > 1 && <button
                                onClick={() => views === 1 ? setViews(data?.vehicle_documents?.length) : setViews(1)}
                                className='text-[#9E77ED] text-[.9rem]'>{views === 1 ? <span>View more ({data?.vehicle_documents?.length - 1})</span> : <span>View less</span>}</button>}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {new Array(views).fill(0).map((item, index) => (
                                <div key={index} className='relative'>
                                    <Image alt="NSpare" src={`${data?.vehicle_documents[index]}`} width={"14rem"} height="14rem" className="object-cover" />
                                </div>
                            ))}
                        </div>
                        <div className="">Car Issue:</div>
                        <div className="px-2 py-3 rounded-xl w-full lg:w-3/4 h-40 border ">
                            <div className="text-[.9rem]">{data?.car_issue} </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
