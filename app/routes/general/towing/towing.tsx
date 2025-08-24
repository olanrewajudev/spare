

import CardStyles from '~/components/general/CardStyles'
import GetInTouch from '~/components/general/GetInTouch'
import NspareJourney from '~/components/general/NspareJourney'
import { Apis, clientFetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import React, { Suspense, useCallback, useEffect, useState } from 'react'
import { FaArrowLeftLong, FaArrowRightLong, FaStar } from 'react-icons/fa6'
import { GrLocation } from 'react-icons/gr'
import { IoChevronDownSharp } from 'react-icons/io5'
import { AllMechanicOptions, LocalStates } from '~/utils/functions';
import { Menu, MenuItem } from '@mui/material';
import { Link, useNavigate, useSearchParams } from 'react-router'
import type { towingProps } from 'global'


export default function TowingPage() {
    const [params,] = useSearchParams()
    const [data, setData] = useState<towingProps>({})
    const [isLoading, setIsLoading] = useState(true)
    const [anchorEl, setAnchorEl] = React.useState(null);
    const navigate = useNavigate()
    const open = Boolean(anchorEl);
    const [form, setForm] = useState({
        location: params.get('service_address') || '',
        category: 'All'
    });



    const FetchData = useCallback(async (value: string) => {
        setIsLoading(true)
        try {
            const response = await clientFetchUrl(`${Apis.marketplace.towings}${value ? `?state=${value}` : ''}`)
            return setData(response)
        } catch (error) {
            return console.log(error)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        FetchData(params.get('service_address') ?? '')
    }, [FetchData, params])



    function SideViewContainer({ FetchData }: { FetchData: (value: string) => void }) {
        const handleClick = (event: React.MouseEvent<any>) => {
            setAnchorEl(event.currentTarget);
        };
        const handleClose = () => {
            setAnchorEl(null);
        };
        const pushToForm = (city: { name: string }) => {
            setForm({
                ...form,
                location: city.name
            })
            handleClose()
            const detail = {
                "service_address": city.name,
            }


            navigate(`?&service_address=${detail.service_address}`)
            return FetchData(city.name)
        }
        return (
            <div className="">
                <div className="w-11/12 mx-auto">
                    <div className="flex items-center justify-between md:gap-5 w-full md:justify-none">
                        <h1 className='font-bold'>All Towing Services</h1>
                        <div className=' text-xs px-1 py-1'>Clear All</div>
                    </div>
                    <div className="mt-3 text-zinc-400">Showing {data?.results?.length} of {data?.count}</div>
                </div>
                <div className="mt-5 w-full relative border-y py-3">
                    <div className="flex items-center justify-between">
                        <h1 className='text-left font-bold text-lg'>Hire Towing service by location</h1>
                        <IoChevronDownSharp className='text-sm' />
                    </div>
                    <div className="">
                        <button
                            id="basic-button"
                            aria-controls={open ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}
                            className="w-full flex items-center justify-between border h-14 relative pb-2 rounded-md px-4">
                            <h1 className='text-left'>{form.location}</h1>
                            <IoChevronDownSharp className='text-sm' />
                        </button>
                    </div>
                    <div>
                        <Menu
                            id="basic-menu"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            className="h-[30rem]"
                            MenuListProps={{
                                'aria-labelledby': 'basic-button',
                            }}
                        >
                            {LocalStates.map((city, i) => (
                                <MenuItem onClick={() => pushToForm(city)} className="mb-2 shadow-sm text-black cursor-pointer" key={i}>
                                    <h3>{city.name}</h3>
                                </MenuItem>
                            ))}
                        </Menu>
                    </div>
                </div>
                <CardStyles businessTag="towing" contact={'Contact Towing Service'} />

            </div>
        )
    }

    if (isLoading) return (
        <div className='w-full  py-10 mt-5'>
            <div className="border-b pb-3">
                <div className="justify-between flex flex-col md:flex-row items-start gap-16  w-11/12 mx-auto">
                <SideViewContainer FetchData={FetchData} />
                <div className="md:w-[70%] ">
                    <div className="text-center my-20">Loading Data...</div>
                </div>

            </div>
            </div>
            <GetInTouch />
            <NspareJourney />
        </div>
    )

    if (!isLoading && (data.results && data?.results?.length < 1)) return (
        <div className='w-full  py-10 mt-5'>
            <div className="border-b pb-3">
                <div className="justify-between flex flex-col md:flex-row items-start gap-16  w-11/12 mx-auto">
                    <SideViewContainer FetchData={FetchData} />
                    <div className="md:w-[70%] ">
                        <div className="text-center my-20">No records found...</div>
                    </div>

                </div>
            </div>
            <GetInTouch />
            <NspareJourney />
        </div>
    )
    return (
        <div className='w-full  py-10 mt-5'>
            <div className="justify-between flex flex-col md:flex-row items-start gap-5 md:gap-2  w-11/12 mx-auto border-b pb-3">
                <div className="order-2 md:order-1">
                    <SideViewContainer FetchData={FetchData} />
                </div>
                <div className="w-full order-1 md:order-2">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 w-full">
                        {data?.results?.map((item, index: number) => {
                            let fields = item.business_type
                            if (item.business_type === 'All') {
                                const getFields = AllMechanicOptions.slice(1, 3)
                                fields = getFields.join('| ')
                            }
                            return (
                                <Link to={`/towing/${item.id}?${params.toString()}`} key={index} className='flex flex-col px-5 !text-sm md:text-base items-center justify-center text-center gap-3 bg-[#F9FAFB] py-6 w-full'>
                                    <div className={`${item.status === 'LICENSED' ? 'text-green-700 bg-green-100/90' : 'text-orange-700 bg-[#FFFAEB]'} flex items-center text-xs mr-auto rounded-full h-[1.4rem] px-3 capitalize gap-2 ml-10`}> <div className={`w-2 h-2 rounded-full ${item.status === 'LICENSED' ? 'bg-green-700' : 'bg-orange-700'}`}></div> {item.status}</div>
                                    <div className="relative size-20">
                                        <Imaged src={`${item.profile_image ?? '/'}`} className="rounded-full object-cover" />
                                    </div>
                                    <div className="font-semibold">{item.name}</div>
                                    <div className="font-light text-slate-500 flex items-center gap-1 text-xs"> <GrLocation /> <span className="text-primary text-left">{item.address}, {item.state}</span> </div>
                                    <div className="font-light text-slate-500">{fields}</div>
                                    <div className="flex items-center gap-3">
                                        <span className=' text-slate-500'>{item.stars}</span>
                                        <div className="flex items-center">
                                            {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className={`${(i + 1) <= 4 ? `text-orange-400` : 'text-zinc-500'}`} />)}
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>

            </div>
            <div className="w-11/12 mx-auto mt-6 flex items-center justify-between gap-2 text-xs md:text-sm">
                <div className="flex items-center gap-2 cursor-pointer px-5 rounded-md py-1.5 border">
                    <FaArrowLeftLong className='text-md' />
                    <p> Previous</p>
                </div>
                <div className=" flex items-center gap-4 text-sm md:text-md">
                    <p className='px-4 py-2 border rounded-md bg-slate-200'>1</p>
                    <p>2</p>
                    <p>3</p>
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

