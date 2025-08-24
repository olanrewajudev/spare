import React, { useState } from 'react'
import { FaCheck } from 'react-icons/fa6'

type componentProps = {
  Options: string[]
  active: string 
  setActive: (value: string) => void
}

export default function NSparecheckbox({ Options, active, setActive }: componentProps) {
  const handleActive = (val: string) => {
    if (active !== val) {
      setActive(val)
    } else {
      setActive('')
    }
  }
  return (
    <div className="flex flex-row flex-wrap gap-5">
      {Options.map((item: any, index: any) => (
        <div onClick={() => handleActive(item)} className='flex items-center gap-2 cursor-pointer' key={index}>
          {active !== item && <div className="size-5 rounded-md border border-slate-300"></div>}
          {active === item && <div className="border border-purple size-5 rounded-md flex items-center justify-center">
            {/* <div className="bg-purple size-2.5 rounded-md"></div> */}
            <FaCheck className='text-purple' />
          </div>}
          <div className="">{item}</div>
        </div>
      ))}
    </div>
  )
}
