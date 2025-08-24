 
import { Apis, fetchUrl } from '~/services/Apis';
import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";
import { useSelector } from 'react-redux';
import { Link } from 'react-router';

export default function InventoryPage() {
const [business, setBusiness] = useState({})

    const { data, isLoading } = useQuery({
        queryKey: ['all-inventories-auth'],
        queryFn: async () => {
            const [response1, response2] = await Promise.all([
                fetchUrl(Apis.vendor.inventory),
                fetchUrl(`${Apis.vendor.my_business}`)
            ])
            console.log(response2, 'invovo')
            setBusiness(response2)
            return response1
        }
    })


    if(isLoading) return (
        <div className='w-11/12 lg:w-10/12 mx-auto my-10'>
            <div className='flex justify-between'>
                <div className='text-3xl font-bold col-span-2'>Inventory</div>
               {Object.keys(business)?.length < 1 ? <div className="font-medium text-red-600 text-sm capitalize">Not verified</div> : <Link to="/auth_vendor/inventory/add_product">
                    <div className='bg-primary px-4 py-2 rounded-lg text-white w-fit'>New product</div>
                </Link>}
            </div>
            <div>
                <div className="text-center">Loading Inventories...</div>
            </div>
        </div>
    )


    return (
        <div className='w-11/12 lg:w-10/12 mx-auto my-10'>
            <div className='flex justify-between'>
                <div className='text-3xl font-bold col-span-2'>Inventory</div>
                {Object.keys(business)?.length < 1 ? <div className="font-medium text-red-600 text-sm capitalize">Not verified</div> : <Link to="/auth_vendor/inventory/add_product">
                    <div className='bg-primary px-4 py-2 rounded-lg text-white w-fit'>New product</div>
                </Link>}
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10'>
                {data?.results?.map((item: any, i: number) => (
                    <div key={i}>
                            <Link to={`/auth_vendor/inventory/${item.slug}/`}>
                                <div className='shad rounded-lg p-4 w-full flex justify-between' >
                                    <div className='flex gap-3'>
                                        <div className=' rounded-2xl flex items-center justify-center bg-[#ede8ed] p-1'>
                                            <div className="relative size-16">
                                            <Imaged src={item.media[0]}className="object-cover rounded-full" />
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-1 text-sm'>
                                            <div className='capitalize font-semibold'>{item.name}</div>
                                            <div className='font-medium text-xs'>{NairaSign}{Math.floor(item?.price)?.toLocaleString()}</div>
                                            <div className='text-zinc-400 text-xs'>Stock: {item.quantity_in_stock} units</div>
                                        </div>
                                    </div>
                                    <BsThreeDotsVertical className='text-lg text-zinc-400' />
                                </div>
                            </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}