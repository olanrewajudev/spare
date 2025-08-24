 import EditDescription from '~/components/vendor/EditDescriptionModal';
import EditPriceModal from '~/components/vendor/EditPriceModal';
import EditStockModal from '~/components/vendor/EditStockModal';
import { Apis, fetchUrl } from '~/services/Apis';
import { NairaSign } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import { useQuery } from '@tanstack/react-query';
import { Image } from 'antd';
import React, { useState } from 'react'
import { IoArrowBackSharp } from "react-icons/io5";
import { Link, useParams } from 'react-router';

export default function InventoryProductsPage() {
    const { slug } = useParams()
    const [activeImage, setActiveImage] = useState('')
    const [actives, setActives] = useState(1)


    const { data, isLoading, refetch } = useQuery({
        queryKey: [`all-inventories-auth-single-${slug}`],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.vendor.inventory}${slug}/`)
            setActiveImage(response?.media[0])
            return response
        }
    })

    if (isLoading) return (
        <div>Loading inventory...</div>
    )

    return (
        <>
            <div className='w-11/12 lg:w-10/12 mx-auto my-10'>
                <Link to="/auth_vendor/inventory" className='text-3xl'>
                    <IoArrowBackSharp />
                </Link>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-14 mt-10'>
                    <div className='lg:col-span-1 flex flex-col gap-6'>
                        <div className="">
                            <div className=' rounded-2xl flex items-center justify-center bg-[#ede8ed] py-3 px-5'>
                                <Image src={activeImage} style={{ height: "14rem", width: "14rem" }} className='object-cover' alt="NSpare" />
                            </div>
                            <div className="overflow-x-auto scrollsdown mt-2">
                                <div className="grid grid-cols-4 items-center gap-2">
                                    {data?.media?.map((item: string, index: number) => (
                                        <div
                                            onClick={() => setActiveImage(item)}
                                            className="relative size-20 bg-white p-1 rounded-md mx-auto group overflow-hidden" key={index}>
                                            <Imaged src={item}className="rounded-md size-full object-contain cursor-pointer group-hover:scale-110 transition-all" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col'>
                            <div className='flex flex-col gap-1'>
                                <div className='capitalize font-bold text-lg'>{data?.name}</div>
                                <div className='font-bold text-lg'>{NairaSign}{Math.floor(data?.price)?.toLocaleString()}</div>
                                <div className='text-zinc-500 font-medium'>Stock: {data?.quantity_in_stock} units</div>
                            </div>
                            <div className='flex flex-col gap-4'>
                                <div className='grid grid-cols-2 gap-4'>
                                    {data?.name && <EditStockModal
                                        refetch={refetch}
                                        single={data}
                                        slug={slug || ''}
                                    />}
                                    {data?.name && <EditPriceModal
                                        refetch={refetch}
                                        single={data}
                                        slug={slug || ''}
                                    />}
                                </div>
                                {data?.name && <EditDescription
                                    refetch={refetch}
                                    single={data}
                                    slug={slug || ''}
                                />}
                            </div>
                        </div>
                    </div>
                    <div className='col-span-2 flex flex-col gap-2'>
                        <div className="flex items-center w-fit">
                            <button onClick={() => setActives(1)} className={`py-3 border border-primary px-4 rounded-tl-xl cursor-pointer rounded-bl-xl ${actives === 1 ? 'bg-primary text-white' : 'bg-white text-primary'}`}>Key Features</button>
                            <button onClick={() => setActives(2)} className={`py-3 border border-primary px-4 rounded-tr-xl cursor-pointer rounded-br-xl ${actives === 2 ? 'bg-primary text-white' : 'bg-white text-primary'}`}>Specifications</button>
                        </div>
                        {actives === 1 && <div>
                            {data?.key_features ? <div className="">
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Material</div>
                                    <div className="text-right font-bold">{data?.key_features?.material}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Position</div>
                                    <div className="text-right font-bold">{data?.key_features?.position}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Warranty</div>
                                    <div className="text-right font-bold">{data?.key_features?.warranty}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Noise Reduction</div>
                                    <div className="text-right font-bold">{data?.key_features?.noise_reduction}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Dust Reduction</div>
                                    <div className="text-right font-bold">{data?.key_features?.dust_reduction}</div>
                                </div>
                            </div> : <div className="text-center text-zinc-500">No key features found.</div>}
                        </div>}
                        {actives === 2 && <div>
                            {data?.specifications ? <div className="">
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Thickness</div>
                                    <div className="text-right font-bold">{data?.specifications?.thickness}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Width</div>
                                    <div className="text-right font-bold">{data?.specifications?.width}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Length</div>
                                    <div className="text-right font-bold">{data?.specifications?.length}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">Material Code</div>
                                    <div className="text-right font-bold">{data?.specifications?.material_code}</div>
                                </div>
                                <div className="grid grid-cols-2 p-2.5">
                                    <div className="">OEM Part Number</div>
                                    <div className="text-right font-bold">{data?.specifications["oem part_number"]}</div>
                                </div>
                            </div> : <div className="text-center text-zinc-500">No Specifications found.</div>}
                        </div>}
                        <div className='font-bold text-lg mt-10'>Description</div>
                        <div className='text-zinc-600 font-medium whitespace-pre-wrap'>{data?.description}</div>
                    </div>
                </div>
            </div>
        </>
    )
}