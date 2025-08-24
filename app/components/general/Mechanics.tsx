
import React, { useState } from 'react'
import { FaArrowLeftLong, FaArrowRightLong, FaStar } from 'react-icons/fa6'
import { Mechs } from '~/utils/pageUtils';
import { TiStarHalf } from "react-icons/ti";
import Imaged from '~/utils/Imaged';
import { AllMechanicOptions, MechanicAccountTypes } from '~/utils/functions';
import { GrLocation } from 'react-icons/gr';
import { Link } from 'react-router';
import type { mechanicProps } from 'global';

type componentProps = {
    data: mechanicProps[] 
    params: string
}

const Mechanics = ({ data, params }: componentProps) => {

    const [currentPage, setCurrentPage] = useState(1)
    const recordsPerPage = 4;
    let lastIndex = currentPage * recordsPerPage;
    let firstIndex = lastIndex - recordsPerPage;
    const records = Mechs.slice(firstIndex, lastIndex)
    const npage = Math.ceil(Mechs.length / recordsPerPage)
    // const numbers = npage > 0 ? [...Array(npage).keys()].slice(1) : []

    if (records.length === 0) {
        firstIndex = 0
    }
    if (firstIndex === 0) {
        firstIndex = 1
    }


    const prevPage = () => {
        if (currentPage !== 1) {
            setCurrentPage(currentPage - 1)
        }
    }
    const nextPage = () => {
        if (currentPage !== npage) {
            setCurrentPage(currentPage + 1)
        }
    }

    if(data.length < 1) return null

    return (
        <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-2'>
            <div className="hidden lg:flex  items-center gap-2 cursor-pointer rounded-md justify-center">
                <div onClick={prevPage} className=" bg-white flex items-center gap-2 px-3 py-1.5 rounded-full w-10 h-10  ">
                    <FaArrowLeftLong className='text-md' />
                </div>
            </div>
            {data?.map((item, index: number) => {
                let fields = item.business_type
                if (item.business_type === 'All') {
                    const getFields = AllMechanicOptions.slice(1, 3)
                    fields = getFields.join('| ')
                }
                const isVerified = item.status === MechanicAccountTypes[MechanicAccountTypes.length - 1]?.value ? true : false
                return (
                    <Link to={`/mechanics/${item.id}?${params}`} key={index} className='px-3 text-sm md:text-base bg-[#F9FAFB] py-6 w-full'>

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
            <div className="hidden lg:flex items-center gap-2 cursor-pointer  rounded-full justify-center">
                <div onClick={nextPage} className=" bg-white flex items-center gap-2 px-3 py-1.5 rounded-full w-10 h-10  ">
                    <FaArrowRightLong className='text-md' />
                </div>
            </div>
        </div>

    )
}

export default Mechanics