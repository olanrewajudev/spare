import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { FaStar } from 'react-icons/fa6'

type componentProps = {
    ele: {
        author: string
        rating: number 
        review: string
    }
}

function SingleUserReview({ele}: componentProps) {
    const { data, isLoading } = useQuery({
        queryKey: ['get-towing-service-request-reviews-user'],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.user_profile.single}${ele?.author}/`)
            return response
        }
    })
    return (
        <div>
            <div className="">
                <div className="flex items-start w-full justify-between my-5">
                    <div className="flex items-center gap-2">
                        <div className="relative size-16">
                            <Imaged src={data?.profile_image} className="rounded-full object-cover size-full" />
                        </div>
                        <div className="flex items-start  flex-col">
                            <div className="">{data?.full_name}</div>
                            <div className="text-[.7rem]">{data?.category?.split('_')?.join(' ')}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        {new Array(ele?.rating).fill(0).map((__, i) => (
                            <FaStar className='text-orange-400' key={i} />
                        ))}
                        <div className="ml-2">{ele?.rating}</div>
                    </div>
                </div>
                <div className="">“{ele?.review}”</div>
            </div>
        </div>
    )
}

export default SingleUserReview