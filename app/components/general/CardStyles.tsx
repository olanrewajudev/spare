import { Apis, clientFetchUrl } from '~/services/Apis';
import { useQuery } from '@tanstack/react-query';
import moment from 'moment';
import React from 'react'
import { Link } from 'react-router';

type componentProps = {
    businessTag: string 
    contact: string
}

type businessProps = {
    end_date: string
    start_date: string
    discount_percentage: string
    image: string
    payment_status: string
    name: string
    business: {
        id: number
    }
    service: {
        mechanic: string
    }
}

const CardStyles = ({businessTag, contact }: componentProps) => {
    const { data, isLoading } = useQuery({
        queryKey: ['marketplace-camapaign-listings'],
        queryFn: async () => {
            let response;
            if(businessTag === 'mechanics') {
                response = await clientFetchUrl(Apis.marketplace.mechanic_service_campaign)
            }
            if(businessTag === 'towing') {
                response = await clientFetchUrl(Apis.marketplace.towing_service_campaign)
            }
            return response
        }
    })

    if (isLoading) return <div>Loading...</div>
    

    if (data?.count > 0) return (
        data?.results?.map((item: businessProps, index: number) => (
            item?.payment_status?.toLowerCase() === 'success' &&
            <div className="h-[32.8rem] w-full mb-3 rounded-2xl relative" style={{ background: `url(${item?.image})center/cover` }} key={index}>
                <div className="bg-black/50 w-full rounded-2xl h-full p-4 flex items-center flex-col text-white">
                    <h1 className='text-[3rem]  font-bold'>{item?.discount_percentage}%</h1>
                    <h1 className='text-[2.9rem] -mt-5 italic font-bold'>Discount</h1>
                    <div className="w-full text-[1rem] mx-auto mt-[13rem] text-center">{moment(new Date(item?.start_date)).format('DD MMM YYYY')} - {moment(new Date(item?.end_date)).format('DD MMM YYYY')}</div>
                    <div className="w-full text-[1rem] mx-auto mt-4 text-center">{item?.name}</div>
                    <div className="mt-6">
                        <Link to={`/${businessTag}/${item?.service?.mechanic ?? item?.business?.id}`} className='py-1.5 bg-white text-black w-fit px-4 mx-auto font-bold rounded-lg text-xs lg:text-sm'>{contact}</Link>
                    </div>
                </div>
            </div>
            //    <div key={index} className="h-[32.8rem] w-full cardst mb-3 rounded-2xl bg-primary relative">
            //         <div className="flex items-center juistify-center flex-col text-white z-10 relative pt-4">
            //             <h1 className='text-[3rem]  font-bold'>{item?.discount_percentage}%</h1>
            //             <h1 className='text-[2.9rem] -mt-5 italic font-bold'>Discount</h1>
            //             <div className="">
            //                 <Imaged className="" width={width} height={height} src={item?.image} />
            //             </div>
            //         </div>
            //         <div className="w-full bg-[#4a1b4a] mt-auto cut text-white ">
            //             <div className="w-11/12 mx-auto flex items-center flex-col gap-4">
            //                 <p className="w-full text-[1rem] mx-auto mt-4 text-center">{item?.name}</p>
            //                 <button className=' py-1.5 bg-white text-black w-fit px-4 mx-auto font-bold rounded-lg'>{contact}</button>
            //             </div>
            //         </div>
            //     </div>
        ))
    )
    return null
}

export default CardStyles