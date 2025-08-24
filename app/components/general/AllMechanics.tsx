import { boxes } from '~/utils/pageUtils'
import React, { useState } from 'react'
import { FaCheck, FaStar } from 'react-icons/fa6';
import { GrLocation } from 'react-icons/gr';
import { IoChevronDownSharp } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import Imaged from '~/utils/Imaged';
import { AllMechanicOptions, LocalStates, MechanicAccountTypes } from '~/utils/functions';
import { Menu, MenuItem } from '@mui/material';
import { Link, useNavigate } from 'react-router';
import CardStyles from './CardStyles';
import type { businessProps } from 'global';

type componentProps = {
    data: {
        count: number
        results: businessProps[]
    }
    params: any
    FetchData: (value: string) => void
    isLoading?: boolean
}


const AllMechanics = ({ data, params, FetchData, isLoading }: componentProps) => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        location: params.get('service_address') || '',
        category: 'All'
    });

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: any) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleCategory = (category: string) => {
        setForm({ ...form, category })
    }

    const pushToForm = (city: { name: string }) => {
        setForm({
            ...form,
            location: city.name
        })
        handleClose()
        const detail = {
            "car_details": params.get('car_details'),
            "service_address": city.name,
            "vehicle_make": params.get('vehicle_make'),
            "vehicle_model": params.get('vehicle_model'),
            "vehicle_year": params.get('vehicle_year'),
            "service": params.get('service'),
        }


        navigate(`?car_details=${detail.car_details}&service_address=${detail.service_address}&vehicle_make=${detail.vehicle_make}&vehicle_model=${detail.vehicle_model}&vehicle_year=${detail.vehicle_year}&service=${detail.service}`)
        return FetchData(city.name)
    }

    return (
        <div className='w-11/12 max-w-[88%] mx-auto py-10'>
            <div className="justify-between flex flex-col md:flex-row items-start gap-10 md:gap-16 border-b pb-4">
                <div className="w-11/12 md:w-[30%] order-2 md:order-1">
                    <div className="border-b pb-3">
                        <div className="flex items-center justify-between md:gap-10 md:justify-none">
                            <h1 className='font-bold text-lg'>All Mechanics</h1>
                            <button className=' text-sm px-3 py-1  rounded-md'>Clear All</button>
                        </div>
                        <div className="mt-3">Showing {data.results?.length} of {data.count}</div>
                    </div>
                    <div className="mt-5 pb-3 border-b">
                        <div className="flex items-center justify-between">
                            <h1 className='text-left font-bold text-lg'>Category of mechanics</h1>
                            <IoChevronDownSharp className='text-sm' />
                        </div>
                        <div className="flex flex-col gap-1">
                            {boxes.map((item: any, i: any) => (
                                <div
                                    onClick={() => handleCategory(item.title)}
                                    className="flex items-center gap-3 p-1 cursor-pointer" key={i}>
                                    {form.category !== item.title ? <div className="size-5 rounded-md border border-slate-300"></div> :
                                        <div className="size-5 rounded-md border-2 border-primary flex items-center justify-center"> <FaCheck className='text-xs' /> </div>}
                                    <div>{item.title}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-5 w-full relative border-b pb-3">
                        <div className="flex items-center justify-between">
                            <h1 className='text-left font-bold text-lg'>Hire mechanic by location</h1>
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
                    <CardStyles businessTag="mechanics" contact={`Contact Mechanic`} />

                </div>


                <div className="order-1 md:order-2">
                    {isLoading ? <div className='my-20 text-center text-primary'>Loading Data...</div> : <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        {data?.results?.length < 1 ? <div className="text-center">No records found</div> : data?.results?.map((item, index) => {
                            // let fields = item.business_type
                            // if (item.business_type === 'All') {
                            //     const getFields = AllMechanicOptions.slice(1, 3)
                            //     fields = getFields.join('| ')
                            // }
                            let fields = item.business_type
                            if (item.business_type === 'All') {
                                const getFields = AllMechanicOptions.slice(1, 3)
                                fields = getFields.join('| ')
                            }
                            const isVerified = item.status === MechanicAccountTypes[MechanicAccountTypes.length - 1]?.value ? true : false
                            return (
                                <Link to={`/mechanics/${item.id}?${params.toString()}`} key={index} className='px-3 text-sm md:text-base bg-[#F9FAFB] py-6 w-full'>

                                    <div className="flex items-center justify-between gap-5">
                                        <img src={"/mechuser/online.svg"} className='' />
                                        <img src={isVerified ? "/mechuser/vm.svg" : "/mechuser/cm.svg"} className='' />
                                    </div>

                                    <div className="flex flex-col items-center justify-center text-center gap-3 text-sm">
                                        <div className="relative size-20">
                                            <Imaged src={`${item.profile_image}`} className="rounded-full object-cover" />
                                        </div>
                                        <div className="font-semibold">{item.name}</div>
                                        <div className="font-light text-slate-500 flex items-center gap-1"> <GrLocation /> <span className="text-primary">{item.address}, {item.state}</span> </div>
                                        <div className="font-light text-slate-500">{fields}</div>
                                        <div className="flex items-center gap-3">
                                            <span className=' text-slate-500'>{item.stars}</span>
                                            <div className="flex items-center">
                                                {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className={`${(i + 1) <= 4 ? `text-orange-400` : 'text-zinc-500'}`} />)}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>}
                </div>

            </div>
            <div className="w-11/12 mx-auto mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer px-5 rounded-md py-1.5 border">
                    <FaArrowLeftLong className='text-md' />
                    <div> Previous</div>
                </div>
                <div className=" flex items-center gap-4 text-sm md:text-md">
                    <div className='px-4 py-2 border rounded-md bg-slate-200'>1</div>
                    <div>2</div>
                    <div>3</div>
                    <div>4</div>
                    <div>...</div>
                    <div>8</div>
                    <div>9</div>
                    <div>10</div>
                </div>
                <div className="flex items-center gap-2 cursor-pointer px-5 rounded-md py-1.5 border">
                    <div> Next</div>
                    <FaArrowRightLong className='text-md' />
                </div>
            </div>
        </div>
    )
}

export default AllMechanics