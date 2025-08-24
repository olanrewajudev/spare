import React from 'react'
import { salesOrders } from './mechutils'
import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'

const AllTrends = () => {
  return (
    <div className='w-full'>
        <div className=" flex items-center gap-5 w-full md:w-3/4  mt-5 justify-between">
        {salesOrders.map((item,i)=>(
            <div key={i} className=" py-1 rounded-md border pl-2 pr-6 flex items-start flex-col gap-1">
                <div className='text-[.9rem]'>{item.title}</div>
                <div className='font-bold text-[1.3rem]'>{NairaSign}{item.amount}</div>
               <div className={`${item.isUp === true ? 'bg-green-200 text-green-600' :'bg-red-200 text-red-600'} flex items-center px-2 py-.3 gap-1 rounded-xl `}>
                <Imaged src={`${item.isUp === true ? `/mechuser/arrow.svg`:`/mechuser/arrow-down.svg`}`} width={7} height={7} alt='NSpare'/>
                <div className="text-[10px] ">{item.desc}</div>
               </div>
            </div>
        ))}
        </div>
        <div className="w-full md:flex items-center gap-2 mt-4 ">
          <div className="md:w-1/2 ">
          <Imaged src={`/mechuser/chart.svg`} width={1236} height={100} alt='NSpare'/>
          </div>
           <div className="md:w-1/2 mt-5 md:mt-5">
           <Imaged src={`/mechuser/bar-chart.svg`} width={1236} height={100} alt='NSpare'/>
           </div>
        </div>
    </div>
  )
}

export default AllTrends