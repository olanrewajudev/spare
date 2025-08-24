
import React from 'react'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import { Apis, fetchUrl } from '~/services/Apis'
import moment from 'moment'
import { useNavigate } from 'react-router'
import ServiceStatus from '~/utils/ServiceStatus'

const AppointmentTable = ({ dataSize }: {dataSize: number}) => {
    const navigate = useNavigate()
    const { data, isLoading } = useQuery({
        queryKey: ['auth-mechanic/schedule-dashboard'],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.mechanics.appointments}${dataSize ? `?limit=${dataSize}` : ''}`)
            return response
        }
    })

    if (isLoading) return (
        <div className='my-20 text-center text-primary'>Loading Data...</div>
    )

    return (
        <div className='w-full'>
            <div className="border relative overflow-x-auto scrollsdown shadow-none sm:rounded-lg">
                <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
                        <tr>
                            <th scope="col" className="w-[15%] px-4">
                                <div className="flex items-center gap-3">
                                    <input id="checkbox-all-search" type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100" />
                                    <div className="checkbox-all-search font-light truncate" >Order number</div>
                                </div>
                            </th>
                            <th scope="col" className="px-2 w-[10%] py-3">
                                <div className="flex items-center gap-2">
                                    <div className="">Date</div>
                                    <Imaged src={`/mechuser/arrow-up.svg`} width={16} height={16} alt='NSpare' />
                                </div>
                            </th>
                            <th scope="col" className="px-6 w-[50%] py-3">
                                Customer
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" className="px-6 py-3">
                                <div className="lg:hidden">options</div>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.results?.map((item: any, i: any) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr onClick={() => navigate(`/mechuser/schedule/${item.id}`)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                    <td className="w-4 p-4 ">
                                        <div className="flex items-center gap-3">
                                            <input id="checkbox-all-search" type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100" />
                                            <div className="checkbox-all-search text-xs" >{item.id?.slice(0, 20)}...</div>
                                        </div>
                                    </td>
                                    <th scope="row" className=" py-4 font-medium text-gray-900 whitespace-nowrap ">
                                        <div className="flex items-left flex-col text-sm">
                                            <div className="">{moment(item.created_at).format('MMM DD, YYYY')}</div>
                                            <div className="">{moment(item.created_at).format('hh:mm a')}</div>
                                        </div>
                                    </th>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2 items-center">
                                            <div className="relative size-12">
                                                <Imaged src={`${item?.car_owner?.profile_image ?? ''}`}className="object-cover rounded-full" />
                                            </div>
                                            <div className="flex items-left flex-col text-sm">
                                                <div className="">{item?.car_owner?.full_name}</div>
                                                <div className="">{item?.car_owner?.phone_number}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {ServiceStatus(item.status)}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Imaged src={`/mechuser/vertical.svg`} className='cursor-pointer' width={20} height={70} alt='NSpare' />
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default AppointmentTable