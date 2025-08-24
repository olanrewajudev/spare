import React from 'react'
import { Link } from 'react-router'
import Imaged from '~/utils/Imaged'
import { FeatureOptions } from '~/utils/pageUtils'

export default function Features() {
  return (
    <div className="w-full ">
      <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
        <div className="text-center text-primary">What NSpare Offers</div>
        <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
          <div className="text-center text-[2rem] font-bold">NSpare Features</div>
          <div className="text-center text-[1.3rem] font-medium">Your Car, Our Priority — On-Demand Auto Care, Anytime, Anywhere</div>
          <div className="text-center text-[1rem] text-[#82828a]">NSpare is your go-to mechanic and towing app, designed to simplify how you maintain, repair, and manage your vehicle in Nigeria. With powerful features tailored to meet the everyday needs of vehicle owners, NSpare connects you to trusted professionals, quality spare parts, and fast roadside support — all from your phone or computer.</div>
        </div>
      </div>
      <div className="w-full h-fit py-10 bg-[#f9fafb] mt-20">
        <div className="flex items-center text-center flex-col gap-2">
          <h4 className='main'>Features on mobile and PC</h4>
          <h1 className='text-[2rem] font-bold'>What you enjoy on NSpare</h1>
          <p className=' text-[#82828a] text-[1rem]'>NSpare is available on android, IOS and web.</p>
        </div>
        <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-3 mt-10 gap-10">
          {FeatureOptions.map((item: any, i: any) => (
            <div className="flex flex-col md:w-[90%] text-center items-center gap-3 " key={i}>
              <Imaged src={item.img} width={50} height={30} alt="NSpare" />
              <h1 className='text-[1rem]'>{item.title}</h1>
              <p className='text-base font-extralight'>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full mt-14 ">
        <div className="flex flex-col md:flex-row w-11/12 mx-auto gap-5 items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className='text-[1.5rem] font-bold'>Start your NSpare journey today</h1>
            <p className='text-[1rem] text-[#82828a]'>Join over 4,000+ startups already growing with Untitled.</p>
          </div>
          <Link to="/signup" className='mainbg px-4 py-2 rounded-md text-white'>Get started</Link>

        </div>
        <hr className='w-11/12 mx-auto my-16' />
      </div>
    </div>
  )
}
