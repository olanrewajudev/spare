 

import AccountSettings from '~/components/mechanic/AccountSettings'
import ManageBusiness from '~/components/mechanic/ManageBusiness'
import MechServiceSetting from '~/components/mechanic/MechServiceSetting'
import Security from '~/components/mechanic/Security'
import { Apis, fetchUrl } from '~/services/Apis'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { BsExclamationCircle } from 'react-icons/bs'

export default function LogisticsSettingsPage () {
  const links = [
    { title: "Account Settings", id:1 },
    { title: "Manage Business", id:2 },
    { title: "Security", id:3 },
    { title: "Services", id:4 },
  ]
  const [active, setActive] = useState(links[0].id)
  const selectName = (i: React.SetStateAction<number>) =>{
    setActive(i)
  }
  const {data, isLoading} = useQuery({
    queryKey: ['dashboard-mechanics-settings-business_profile'],
    queryFn: async () => {
      return await fetchUrl(`${Apis.logistics.my_business}`)
    }
  })
  if(isLoading) 
    return (
      <div className="w-11/12 mx-auto mt-3  pt-3 pb-10 ">
        <div className="w-full">
          <div className="font-bold text-[1.5rem]">Settings</div>
  
          <div className="mt-5 flex items-center gap-4">
            {links.map((item, i) => (
              <div className="" key={item.id}>
                <button onClick={() => selectName(item.id)} className={`${active ===  item.id ? 'bg-gray-200':''} px-3 py-2 rounded-md   text-[.8rem]`}>{item.title}</button>
              </div>
            ))}
  
          </div>
          <div className='my-20 text-center text-primary'>Loading Data...</div>
        </div>
      </div>
    )
  return (
    <div className="w-11/12 mx-auto mt-3  pt-3 pb-10 ">
      <div className="w-full">
        <div className="font-bold text-[1.5rem]">Settings</div>

        <div className="mt-5 flex items-center gap-4">
          {links.map((item, i) => (
            <div className="" key={item.id}>
              <button onClick={() => selectName(item.id)} className={`${active ===  item.id ? 'bg-gray-200':''} px-3 py-2 rounded-md   text-[.8rem]`}>{item.title}</button>
            </div>
          ))}

        </div>

        {active === links[0].id &&
         <AccountSettings/>}
        {(active === links[1].id && data?.status === 'LICENSED') && 
         <ManageBusiness data={data} />}
         {(active === links[1].id && data?.status !== 'LICENSED') && <div className="text-center text-zinc-500 mt-10 space-y-2">
          <BsExclamationCircle className="w-fit mx-auto text-2xl" />
          <div>Cannot access business profile. </div>
          <div className="">awaiting approval</div>
         </div> }
        {active === links[2].id &&
         <Security/>}
        {active === links[3].id &&
         <MechServiceSetting businessTag={''} />}
      </div>
    </div>
  )
}



