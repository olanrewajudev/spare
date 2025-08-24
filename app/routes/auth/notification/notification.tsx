import { Apis, fetchUrl, postUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import moment from 'moment'
import { CatchError, Swals } from '~/utils/functions'
import { FaArrowLeft } from 'react-icons/fa6'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { useNavigate } from 'react-router'


export default function Notification() {
    const {profile} = useSelector((state: RootState) => state.data)
    const navigate = useNavigate()
    const [loading, setLoading] = useState('')
    const { data, isLoading } = useQuery({
        queryKey: ['auth-notifications-user'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.notifications.all)
            return response
        }
    })

    if (isLoading) return (
        <div className='w-11/12 lg:w-10/12 mx-auto my-20'>
            <div className='capitalize text-3xl '>notifications</div>
            <div className='flex flex-col gap-8 mt-20'>
                <div className="text-center">Loading Data....</div>
            </div>
        </div>
    )

    function GoBack() {
        return navigate('')
    }

    async function MarkAsUnread(item: { id: React.SetStateAction<string>; xtra_info: { mechanic_id: any; appointment_id: any } }) {
        setLoading(item.id)
        try {
            const getUser = await fetchUrl(`${Apis.user_profile.single}${item.xtra_info.mechanic_id}/`)
            const response = await postUrl(`${Apis.notifications.all}/${item.id}/mark-read/`)
            if (response.status === 200) {
                if (profile.category === "MECHANIC") {
                    return navigate(`/mechuser/requests?query=${item.xtra_info?.appointment_id}`)
                }
                if (profile.category === "TOWING_SERVICE") {
                    return navigate(`/auth_towing/orders/overview/${item.xtra_info?.appointment_id}`)
                }
                if (profile.category === "VEHICLE_OWNER") {
                    if (getUser.category === "TOWING_SERVICE") {
                        return navigate(`/towing/${item.xtra_info?.appointment_id}/request`)
                    }
                    if (getUser.category === "MECHANIC") {
                        return navigate(`/mechanics/${item.xtra_info?.appointment_id}/request`)
                    }
                }
            }
        } catch (error) {
            Swals('Request Failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading('')
        }
    }
    return (
        <div className='w-11/12 lg:w-10/12 mx-auto my-20'>
            <div className="flex items-center gap-5">
                <div className="flex cursor-pointer items-center gap-2 mt-3" onClick={GoBack}> <FaArrowLeft /> Back</div>
                <div className='capitalize text-3xl font-bold'>notifications</div>
            </div>
            <div className='flex flex-col gap-8 mt-10'>
                {data?.results?.map((item: any, i: number) => (
                    <div key={i}>
                        <div className='w-full px-3 py-6 shad rounded-xl border border-primary text-sm md:text-base'>
                            <div className='flex justify-between'>
                                <div className='flex gap-2 w-9/12'>
                                    <div>
                                        <div className='size-14 relative'>
                                            <Imaged src={`${item.xtra_info?.avatar ?? '/'}`}className="rounded-full" />
                                        </div>
                                    </div>
                                    <div className='flex flex-col gap-2'>
                                        <div className=''>
                                            <div className='font-bold'>{item.title}</div>
                                            <div>{item.body}</div>
                                        </div>
                                        <div>{item.content}</div>
                                        <div className='flex items-center gap-4 capitalize mt-2'>
                                            <div>dismiss</div>
                                            {loading === item.id ? <div>Viewing request...</div> : <button onClick={() => MarkAsUnread(item)} className='text-primary font-[550]'>View</button>}
                                        </div>
                                    </div>
                                </div>
                                <div className='text-right'>{moment(item.created_at).fromNow()}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}