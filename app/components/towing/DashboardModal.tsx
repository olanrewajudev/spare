
import { Apis, clientFetchUrl, fetchUrl } from '~/services/Apis'
import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import React from 'react'
import { FaStar } from 'react-icons/fa6'
import { IoArrowBack } from 'react-icons/io5'
import { MdCheck } from 'react-icons/md'

const ServicesData = [
    {
        title: 'Order confirmed with service order id number',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
    {
        title: 'Vehicle issue confirmed by towing service',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
    {
        title: 'Towing service enroute to vehicle owner location',
        date: '12/12/23 | 13:23',
        img: '/user/ic9.svg'
    },
    {
        title: 'Vehicle towed successfully to preferred location',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
]

type componentProps = {
    closeView: () => void
    single: {
        id: number
        car_owner: {
            profile_image: string
            full_name: string
        }
        payment_status: string
        service_address: string
        service_charge: string
        created_at: string
        vehicle_documents: string[]
    }
}


export default function DashboardModal({ closeView, single }: componentProps) {

    const { data, isLoading } = useQuery({
        queryKey: [`towing-service-request-${single?.id}`],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.marketplace.towing_service_request}${single?.id}/review-details/`)
            return response
        }
    })
    return (
        <ModalLayout closeview={closeView}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-5 rounded-xl max-w-6xl">
                <div className="">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={closeView}>
                        <IoArrowBack />
                        <div className="font-medium">Regular towing - {single.service_address}</div>
                    </div>
                    <div className="flex my-5">
                        <div className="text-3xl font-medium">{NairaSign}{single.service_charge?.toLocaleString()}</div>
                        <div className="flex items-center text-xs gap-1 bg-[#ECFDF3] rounded-full px-2 h-6 text-green-600">
                            <MdCheck />
                            <div className="capitalize">{single.payment_status}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                        <div className='flex items-center gap-1 border-r pr-3'>
                            {single?.car_owner?.profile_image &&
                                <div className="relative size-14"><Imaged src={single.car_owner?.profile_image ?? null}className="object-cover rounded-full" />
                                </div>}
                            <div className='text-[#5f215f]'>{single.car_owner?.full_name}</div>
                        </div>
                        <div className='text-sm text-[grey]'>{moment(single.created_at).format('MMM Do, YYYY')}</div>
                    </div>
                    <div className="flex items-center gap-3 mb-3 text-sm">
                        <div className='flex items-center gap-1 border-r pr-3'> Order no: {single.id.toString()?.slice(0, 20)}... </div>
                        <div className=''>Payment method: Wallet</div>
                    </div>
                    <div className="mb-3 text-sm">Service type: Regular towing to {single.service_address}</div>
                    <div className="border border-slate-300 rounded-xl p-5">
                        <div className="border-b pt-1 pb-3">Service Timeline</div>
                        <div className="">
                            <div className="pt-10 pb-5">
                                {ServicesData.map((item: {date: string, img: string, title: string}, index: number) => (
                                    <div className="relative" key={index}>
                                        <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                        {(index) !== ServicesData.indexOf(ServicesData[ServicesData.length - 1]) && <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>}
                                        <div className="flex items-center gap-5 pb-10">
                                            {item?.img && <div className="relative size-7 -mt-7">
                                                <Imaged src={item?.img ?? null}alt="NSpare" />
                                            </div>}
                                            <div className="flex w-full items-center gap-5">
                                                <div className="w-3/4 text-sm">{item.title}</div>
                                                <div className="text-slate-500 text-xs text-right">{item.date}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button className="border border-primary py-2 px-5 text-sm text-primary rounded-lg">Download order receipt</button>
                    </div>
                </div>
                <div className="">
                    {single?.vehicle_documents[0] && <div className="relative w-full h-[22rem] lg:h-[20rem]">
                        <Imaged src={single?.vehicle_documents[0]} />
                    </div>}
                    <div className=" border-t mt-5 pt-3 border-b">
                        <div className="font-medium">Customer service review</div>
                        <div className="flex items-center gap-3 my-5">
                            <div className="relative size-16">
                                <Imaged src="/images/av22.svg"className="object-cover rounded-full" alt="NSpare" />
                            </div>
                            <div className="w-full">
                                <div className="flex">
                                    <div className="w-full">
                                        <div className="">Jimi Daniels</div>
                                        <div className="font-thin text-slate-500 text-sm">Lexus ix250 2019 user</div>
                                    </div>
                                    <div className="flex items-center">
                                        {new Array(5).fill(0).map((_, index: number) => (<FaStar key={index} className='text-yellow-400' />))}
                                        <div className="ml-2">4.8</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm pb-5">“These Toyota brake pads are a game-changer for my Lexus ix250 2019! The braking performance is exceptional, offering smooth and responsive stops every time. I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners!”</div>
                    </div>
                </div>
            </div>
        </ModalLayout>
    )
}
