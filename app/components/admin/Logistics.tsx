
import React from 'react'
import { logisticsPartners } from './adminUtils'
import { CiLocationOn } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa6'
import Imaged from '~/utils/Imaged'


const Logistics = ({setScreen}: {setScreen: (value: number) => void}) => {

    return (
        <div className="w-full  grid grid-cols-1 lg:grid-cols-4 gap-4   ">
            
            {logisticsPartners.map((item, index) => {
                return (
                    <>
                        <div key={index} onClick={()=> setScreen(4)}  className="bg-[#f9fafb] p-3 cursor-pointer">
                            <div className={` ${item.status === 'offline' ? 'bg-[#fffaeb]' : 'bg-[#e6f8ef]'} flex items-center gap-2  rounded-full px-3 w-fit py-1 mt-4 ml-2`}>
                                <div className={`${item.status === 'offline' ? 'bg-red-500' : 'bg-green-500'}  text-3xl shadow-sm w-2 h-2 rounded-full`}></div>
                                <div className={`${item.status === 'offline' ? 'text-red-500' : 'text-green-600'}  font-light text-xs`}>{item.status}</div>
                            </div>
                            <div className="w-fit rounded-full mt-3 bg-black mx-auto h-fit ">
                                <Imaged src={item.img} className='rounded-full object-cover mx-auto size-10' />
                            </div>
                            <div className="w-11/12 mx-auto items-center flex flex-col gap-2">
                                <h1 className='font-bold md:text-md text-center capitalize  text-lg'>{item.name}</h1>
                                <div className="flex items-center gap-1">
                                    <CiLocationOn className='' />
                                    <div className='text-[.9rem]'>{item.location}</div>
                                </div>
                                {/* <div className='mb-3 font-normal md:text-sm text-xs'>{item.field}</div> */}
                                <div className="flex items-center px-2 gap-2 w-11/12 justify-center mx-auto mb-4">
                                    <div className='w-[20%]'>{5}</div>
                                    <div className="w-fit flex items-center gap-1">
                                        <FaStar className='text-orange-400' />
                                        <FaStar className='text-orange-400' />
                                        <FaStar className='text-orange-400' />
                                        <FaStar className='text-orange-400' />
                                        <FaStar className='text-slate-500' />

                                    </div>
                                </div>
                            </div>
                        </div>

                    </>

                )
            })}
            
        </div>

    )
}

export default Logistics