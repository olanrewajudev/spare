
import SpareInput from '~/components/general/SpareInput';
import SparePartCards from '~/components/general/SparePartCards';
import { NairaSign } from '~/utils/functions';
import { FiSearch } from "react-icons/fi";
import { IoChevronDownSharp } from "react-icons/io5";
import { FaArrowLeftLong, FaArrowRightLong, FaStar } from 'react-icons/fa6'
import GetInTouch from '~/components/general/GetInTouch';
import NspareJourney from '~/components/general/NspareJourney';
import Imaged from '~/utils/Imaged';
import { useQuery } from '@tanstack/react-query';
import { Apis, clientFetchUrl } from '~/services/Apis';
import { Link } from 'react-router';
import type { sparePartsProps } from 'global';

export default function SpareParts() {

    const { data, isLoading } = useQuery({
        queryKey: ['home-spare-parts-listings'],
        queryFn: async () => {
            return await clientFetchUrl(Apis.marketplace.spare_parts)
        }
    })

    if (isLoading) return (
        <div>Loaiding....</div>
    )
    return (
        <div className='w-11/12 mx-auto lg:w-10/12 mt-12'>
            <div className="w-2/4 mx-auto border h-10 py-2 rounded-md flex items-center gap-3 pl-3">
                <FiSearch />
                <input type="text" className='pl-1 text-xs outline-none w-full h-full' placeholder='What spare parts are you looking for?' />
            </div>
            <div className="w-full mt-10 px-0 grid grid-cols-1 lg:grid-cols-7 gap-8 border-t pt-3">
                <div className="lg:col-span-2 order-2 lg:order-1">
                    <div className="flex items-center justify-between">
                        <h1 className=' font-bold'>All spare parts</h1>
                        <p className='text-sm text-zinc-400'>Clear all</p>
                    </div>
                    <div className="text-sm text-zinc-400 mt-2">Showing 18 of 180</div>
                    <div className="flex items-center justify-between border-t pt-3 mt-3">
                        <h3 className='text-md font-bold '>Buy spare parts by vehicle</h3>
                        <IoChevronDownSharp />
                    </div>
                    <div className="flex w-full items-center gap-3 flex-col mt-3">
                        <SpareInput value={`Toyota`} />
                        <SpareInput value={`Camry`} />
                        <SpareInput value={`2021`} />
                    </div>
                    <div className="flex items-center justify-between mt-4">
                        <h3 className='text-md font-bold'>Buy spare parts by location</h3>
                        <IoChevronDownSharp />
                    </div>
                    <div className=" mt-3 border-b pb-3">
                        <SpareInput value={`Lagos`} />
                    </div>

                    <div className="mt-3 flex items-center flex-col gap-4">
                        <SparePartCards desc={'20% discount on all Kumho tyres bought from ReviveTech Services'} image={`/spare-parts/tyre.svg`} width={100} height={200} />
                        <SparePartCards desc={'20% discount on all Gonher batteries bought from ReviveTech Services'} image={`/spare-parts/battery.svg`} width={250} height={200} />
                        <SparePartCards desc={'20% discount on all Bosch spark plug bought from ReviveTech Services'} image={`/spare-parts/plug.svg`} width={150} height={200} />
                    </div>
                </div>
                <div className="lg:col-span-5 order-1 lg:order-2">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5 w-11/12 mx-auto lg:w-full">
                        {data?.results?.map((item: sparePartsProps, i: number) => (
                            <Link to={`/spare-parts/${item?.slug}`} className="mx-auto w-[100%] bg-[#f9fafb] mb-[12.8%] h-60 border rounded-md" key={i}>
                                <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                                    <div className="relative size-20">
                                        <Imaged src={item?.media[0]} className="size-full rounded-full" />
                                    </div>
                                    <h1 className='text-[1rem] text-[#848991] capitalize'>{item.name}</h1>
                                    <div className="flex items-center">
                                        <p className='px-4 text-[1rem] font-bold'>{NairaSign}{Math.floor(item?.price)?.toLocaleString()}</p>
                                        <Imaged src={`/spare-parts/frame.svg`} width={30} height={30} alt="NSpare" />
                                    </div>
                                    {item?.in_stock && <div className="flex items-center gap-3 text-xs">
                                        <div className=' text-slate-500'>{item?.brand} - </div>
                                        <div className=' text-slate-500'>{item?.quantity_in_stock} in stock</div>
                                    </div>}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div>
            <div className=" mt-6 flex items-center justify-between border-t pt-3">
                <div className="flex items-center gap-2 cursor-pointer px-5 rounded-md py-1.5 border">
                    <FaArrowLeftLong className='text-md' />
                    <p> Previous</p>
                </div>
                <div className=" flex items-center gap-4 text-sm md:text-md">
                    <p className='px-4 py-2 border rounded-md bg-slate-200'>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                    <p>...</p>
                    <p>8</p>
                    <p>9</p>
                    <p>10</p>
                </div>
                <div className="flex items-center gap-2 cursor-pointer px-5 rounded-md py-1.5 border">
                    <p> Next</p>
                    <FaArrowRightLong className='text-md' />
                </div>
            </div>
            <GetInTouch />
            <NspareJourney />

        </div>
    )
}

