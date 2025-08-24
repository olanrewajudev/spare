import React from 'react'
import { FaArrowDown } from 'react-icons/fa6'
import { SlMagnifier } from 'react-icons/sl'
import { Link } from 'react-router'
import NewsLetter from '~/components/general/NewsLetter'
import StartYourJourney from '~/components/general/StartYourJourney'
import Imaged from '~/utils/Imaged'
import { BlogData } from '~/utils/pageUtils'

export default function Blogs() {
  return (
    <div className=''>
      <div className="flex items-center h-[90vh] py-20 gap-7 flex-col px-10 relative bg-primary-light -z-[1]">
        <div className="blogbg absolute bottom-0 left-0 w-full h-[56vh] -z-[1]"></div>
        <div className="w-fit mx-auto bg-[#ece4f8] text-primary py-1.5 px-3 text-xs font-medium rounded-full">Our blog</div>
        <div className="text-4xl lg:text-5xl text-primary font-semibold text-center">NSpare resources and insights</div>
        <div className="font-light text-primary text-center">The latest industry news, interviews, technologies, and resources.</div>
        <form className='flex items-center bg-white p-2 rounded-lg max-w-2xl'>
          <SlMagnifier />
          <input placeholder='Search' className='outline-none border-none text-sm bg-traNSparent' />
        </form>
      </div>
      <div className="-mt-[21rem] z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-11/12 mx-auto lg:w-10/12">
          {BlogData.map((item: any, index: any) => (
            <div className="p-3 bg-white shadow-xl" key={index}>
              <div className="w-full h-44 relative">
                <Imaged src={item.img}className="w-full h-full object-cover" />
              </div>
              <div className="text-primary mt-3 text-xs">{item.tag}</div>
              <div className="font-semibold my-4">{item.title}</div>
              <div className="text-sm text-slate-500 font-light">{item.content}</div>
              <div className="flex gap-2 items-center mt-2">
                <Imaged src={item.author} width={40} height={100} />
                <div className="">
                  <div className="text-sm">{item.name}</div>
                  <div className="font-light text-sm">{item.posted}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-fit mx-auto mt-20">
          <button className='flex items-center gap-5 text-primary bg-primary-light py-3 px-6 rounded-lg'> <FaArrowDown /> Load more </button>
        </div>
        <StartYourJourney/>
        <NewsLetter />
      </div>
    </div>
  )
}
