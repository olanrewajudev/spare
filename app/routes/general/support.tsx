import React from 'react'
import Imaged from '~/utils/Imaged'
import { FooterContacts } from '~/utils/pageUtils'

export default function Support() {
  return (
    <>
      <div className="bg-[#F9F5FF]">
        <div className="w-11/12 mx-auto lg:w-10/12 py-[8rem]">
          <div className="text-center text-primary">Welcome to NSpare Support Center</div>
          <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
            <div className="text-center text-[2rem] font-bold">NSpare Support Center</div>
            <div className="text-center font-bold text-[1rem] text-[#82828a]">We’re here to help!.</div>
            <div className="text-center text-[1rem] text-[#82828a]">Whether you're having trouble booking a mechanic, need assistance with your spare part order, or have a question about your towing request, our team is dedicated to ensuring a smooth experience on the NSpare app.</div>
          </div>
        </div>
      </div>
      <div className="w-11/12 mx-auto lg:w-10/12 my-20 ">
        <div className="flex items-center justify-center flex-col gap-6">
          <div className="text-primary text-xs font-semibold">Contact us</div>
          <div className="font-semibold text-3xl lg:text-4xl text-center">Drive with NSpare’s support</div>
          <div className="text-center text-slate-500 w-10/12 lg:w-3/5 text-xl font-light">Our friendly team is always here to get you through any issue you may have.</div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-20">
          {FooterContacts.map((item: any, index: any) => (
            item.link ?
              <a href={typeof item.link === 'string' ? item.link : undefined} rel="noreferrer" target="_blank" key={index}>
                <div className="flex items-center justify-center flex-col gap-2">
                  <Imaged src={item.img} width={45} height={100} alt="NSpare" style={{ width: 'auto', height: 'auto' }} />
                  <div className="font-semibold capitalize">{item.title}</div>
                  <div className="text-zinc-500 text-sm text-center">{item.content1}</div>
                  <div className="text-primary font-medium text-center text-sm">{item.content2}</div>
                </div>
              </a> :
              <div className="flex items-center justify-center flex-col gap-2" key={index}>
                <Imaged src={item.img} width={45} height={100} alt="NSpare" style={{ width: 'auto', height: 'auto' }} />
                <div className="font-semibold capitalize">{item.title}</div>
                <div className="text-zinc-500 text-sm text-center">{item.content1}</div>
                <div className="text-primary font-medium text-center text-sm">{item.content2}</div>
              </div>
          ))}
        </div>
      </div>
    </>
  )
}
