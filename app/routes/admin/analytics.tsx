import AnalyticsCard from '~/components/admin/AnalyticsCard'
import Imaged from '~/utils/Imaged'
import React from 'react'

const AnalyticsPage = () => {
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <div className="w-full grid grid-cols-1 gap-5  md:grid-cols-2 lg:grid-cols-4">
                    <div className="mt-5  grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="w-52 mx-auto rounded-full h-52  bg-[#f9f5ff] flex items-center justify-center">
                            <div className="w-40 h-40 mx-auto rounded-full  bg-white flex items-center justify-center">
                                <div className="flex items-center flex-col gap-1">
                                    <div className="text-[.5rem]">NSpare total revenue</div>
                                    <div className="font-bold text-[.8rem]">₦20,000,000</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Imaged src={`/admin/line-bar-chat.svg`} width={346} className='mx-auto' height={240} />
                    <AnalyticsCard width={68} height={68} title={`Total NSpare Users`} image={`/admin/small-logo.svg`} number={14} chevron={true} />
                    <AnalyticsCard width={68} height={68} title={`Total services`} image={`/admin/steering.svg`} number={31} />
                </div>


                <div className="flex flex-col lg:flex-row items-start gap-10 my-10 ">
                    <div className="w-full lg:w-[20%] ">
                        <AnalyticsCard width={68} height={68} title={`Total spare parts sold`} image={`/admin/wheel.svg`} number={31} />
                    </div>
                    <div className="px-3 lg:w-[80%] w-full flex items-start flex-col lg:flex-row gap-4  border rounded-xl">
                        <AnalyticsCard width={135} height={56} title={`Vehicle Owners`} image={`/admin/car.svg`} number={143} border={false} drop={false} />

                        <AnalyticsCard width={135} height={56} title={`Mechanics`} image={`/admin/car1.svg`} number={31} border={false} drop={false} />


                        <AnalyticsCard width={100} height={45} title={`Spare parts dealers`} image={`/admin/tools.svg`} number={31} border={false} drop={false} />


                        <AnalyticsCard width={135} height={56} title={`Towing service`} image={`/admin/trucks.svg`} number={31} border={false} drop={false} />


                        <AnalyticsCard width={135} height={56} title={`Logistics & partners`} image={`/admin/motorcycle.svg`} number={31} border={false} drop={false} />
                    </div>
                </div>

               <div className="flex w-full items-start gap-8 flex-col ">
               <Imaged src={`/admin/graph.svg`} width={1280} className='w-full' height={256}/>
               <Imaged src={`/admin/graph.svg`} width={1280} className='w-full' height={256}/>
               </div>
            </div>
        </div>
    )
}

export default AnalyticsPage