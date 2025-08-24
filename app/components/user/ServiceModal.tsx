import Formbutton from '~/utils/Formbutton'
import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { ServiceRequestTimeLines } from '~/utils/pageUtils'
import moment from 'moment'
import React from 'react'
import { FaStar } from 'react-icons/fa6'
import { IoArrowBack } from 'react-icons/io5'
import { useNavigate } from 'react-router'
import ServiceStatus from '~/utils/ServiceStatus'

type componentProps = {
    closeView: () => void
    service: {
        id?: number 
        status?: string 
        vehicle_documents?: string[]
        total_fee?: number 
        car_issue?: string 
        vehicle_make?: string
        vehicle_model?: string
        vehicle_year?: string
        created_at?: string 
        mechanic_detials?: {
            name?: string
            description?: string
        }
    }
}


export default function ServiceModal({ closeView, service }: componentProps) {
    const navigate = useNavigate()
    return (
        <ModalLayout closeview={closeView}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-5 rounded-xl max-w-6xl">
                <div className="">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={closeView}>
                        <IoArrowBack />
                        <div className="font-medium">{service.car_issue}</div>
                    </div>
                    <div className="flex my-5">
                        <div className="text-3xl font-medium">{NairaSign}{service.total_fee?.toLocaleString()}</div>
                        <div className="flex items-center text-xs gap-1 bg-[#ECFDF3] rounded-full px-2 h-6">
                            <div className="p-1 rounded-full bg-green-600"></div>
                            {ServiceStatus(service.status || '')}
                            {/* <div className="capitalize text-green-600">{item.status}</div> */}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 mb-3 text-xs">
                        <div className="border-r pr-3">Mechanic: {service.mechanic_detials?.name}</div>
                        <div className="px-3">
                            <div className="flex items-center gap-2">
                                <div className="">{moment(service.created_at).format('Do MMM YYYY')}</div>
                                <div className="flex items-center">
                                    {new Array(5).fill(0).map((item: any, index: any) => (<FaStar key={index} className='text-yellow-400' />))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 mb-3 text-xs">
                        <div className="border-r pr-3">Service id no: {service.id}</div>
                        <div className="px-3">
                            Payment method: Wallet
                        </div>
                    </div>
                    <div className="text-sm text-slate-600 mb-3">Vehicle issue: {service.car_issue}</div>
                    <div className="border border-slate-300 rounded-xl p-5">
                        <div className="border-b pt-1 pb-3">Service Timeline</div>
                        <div className="">
                            <div className="pt-10 pb-5">
                                {ServiceRequestTimeLines.map((item, index) => {
                                    const findStatus = ServiceRequestTimeLines.findIndex((ele, i) => ele?.title?.includes((service.status || '')?.toLowerCase()))
                                    if(findStatus) return (
                                        <div className="relative" key={index}>
                                            <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                            {(index) !== ServiceRequestTimeLines.indexOf(ServiceRequestTimeLines[ServiceRequestTimeLines.length - 1]) && <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>}
                                            <div className="flex items-center gap-5 pb-10">
                                               {item?.img && <Imaged src={item?.title?.includes((service.status || '')?.toLowerCase()) ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} width={25} height={100} alt="NSpare" />}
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
                        <div className="grid grid-cols-2 gap-10 items-center">
                           {ServiceRequestTimeLines[1]?.title?.includes((service.status || '')?.toLowerCase()) ?
                            <Formbutton title="Pay inspection fee" onClick={() => navigate(`/mechanics/${service.id}/request`)} />
                           : ServiceRequestTimeLines[2]?.title?.includes((service.status || '')?.toLowerCase()) ?
                        //    : service.status?.toLowerCase() === ServiceRequestTimeLines[4]?.title?.toLowerCase() ?
                            <Formbutton title="Pay service charge" onClick={() => navigate(`/mechanics/${service.id}/request`)} />
                        : <div></div> }
                            <div className='mt-6'>
                                <button className="border border-primary py-4 px-5 text-sm text-primary rounded-lg">Download order receipt</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="">
                   {service?.vehicle_documents?.[0] && <div className="relative w-full h-[22rem] lg:h-[20rem]">
                        <Imaged src={`${service?.vehicle_documents[0]}`} className="object-cover rounded-xl" />
                    </div>}
                    <div className=" border-t mt-5 pt-3 border-b">
                        <div className="font-medium">My service review</div>
                        <div className="flex items-center gap-3 my-5">
                            <Imaged src="/images/av22.svg" width={50} height={100} alt="NSpare" />
                            <div className="w-full">
                                <div className="flex">
                                    <div className="w-full">
                                        <div className="">{service.mechanic_detials?.name}</div>
                                        <div className="font-thin text-slate-500 text-sm">{service.vehicle_make} {service.vehicle_model} {service.vehicle_year}</div>
                                    </div>
                                    <div className="flex items-center">
                                        {new Array(5).fill(0).map((item: any, index: any) => (<FaStar key={index} className='text-yellow-400' />))}
                                        <div className="ml-2">4.8</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm pb-5">“{service.mechanic_detials?.description}”</div>
                    </div>
                </div>
            </div>
        </ModalLayout>
    )
}
