import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { NairaSign, UserCategories } from '~/utils/functions'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa6'
import type { profileProps } from 'global'

type componentProps = {
  closeview: () => void 
  itemData: profileProps
}

export default function UserModal({closeview, itemData}: componentProps) {
  const [loaded, setLoaded] = useState(false)

  const {data, isLoading} = useQuery({
    queryKey: ['admin-get-single-user-business-profile'],
    queryFn: async () => {
      setLoaded(false)
      if(itemData.category === UserCategories[3].value){
        const results = await fetchUrl(`${Apis.marketplace.mechanics}${itemData.id}/profile-by-user_id`)
        setLoaded(true)
        return results 
      }
      if(itemData.category === UserCategories[2].value){
        const results = await fetchUrl(`${Apis.marketplace.towings}${itemData.id}/profile-by-user_id`)
        setLoaded(true)
        return results 
      }
      setLoaded(true)
      return false
      
    }
  })

  return (
    <ModalLayout closeview={closeview}>
        <div className="lg:max-w-[90%] rounded-xl bg-white p-8 mx-auto items-center justify-center ">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-5`}>
            <div className="mb-10 lg:mb-0 ">
              <div className="flex items-center gap-3">
                <Imaged onClick={closeview} src={`/admin/arrow-bk.svg`} className="size-8 cursor-pointer" />
                <div className="relative size-14">
                  <Imaged src={itemData?.profile_image || ''} className="object-cover rounded-full" />
                </div>
                <div className="text-[1.3rem]">{itemData.first_name} {itemData.last_name}</div>
                <Imaged src={`/admin/heroicon.svg`} className="size-8" />

              </div>

              <div className="mt-5 flex items-start gap-3">
                <div className="text-[2rem] font-bold">₦23,000</div>
                <div className="px-3 py-1.5 rounded-full font-bold bg-[#ede8ed] main text-[.7rem] ">Total NSpare expense</div>
              </div>

              <div className="mt-5 text-[.9rem] flex items-center gap-4">
                <div className="">Joined 03 Jan 2024</div>
                <div className="flex items-center gap-2">
                  <div className="border h-10 border-gray-200"></div>
                  <div className="">Toyota Camry 2021 User</div>
                  <div className="border h-10 border-gray-200"></div>
                  <div className="flex items-center gap-1">
                    {new Array(5).fill(0).map((item: any, i: any) => (
                      <FaStar className='text-orange-400' key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="my-5 flex items-center gap-2">
                <CiLocationOn className='text-[1rem]' />
                <div className="">Isolo, Lagos</div>
              </div>
              <div className="my-5 mechcol">Darasimi has used NSpare 78 times</div>

              <div className="mt-6 w-full border rounded-xl py-8 px-5">
                <div className="">Darasimi's numbers</div>
                <hr className='my-6' />
                <div className="ml-3 ">
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/bag.svg`} className="size-8" />
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                        <div className="h-20 border w-[2px]"></div>
                      </div>
                      <div className="px-3">Spare parts (23 orders)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/setting.svg`} className="size-8" />
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                        <div className="h-20 border w-[2px]"></div>
                      </div>
                      <div className="px-3">Towing service (21 orders)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/work.svg`} className="size-8" />
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                        <div className="h-20 border w-[2px]"></div>
                      </div>
                      <div className="px-3">Car repairs (18 repairs)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/more-square.svg`} className="size-8" />
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                        <div className="h-20 border w-[2px]"></div>
                      </div>
                      <div className="px-3">Car maintenance (12 times)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/category.svg`} className="size-8" />
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                        <div className="h-20 border w-[2px]"></div>
                      </div>
                      <div className="px-3">Car detailing (11 times)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                  <div className="flex items-start justify-between gap-5">
                    <div className="flex items-start gap-2 w-3/4">
                      <Imaged src={`/admin/activity.svg`} className="size-8" />
                      <div className="w-3 h-3 bg-zinc-400 rounded-full"></div>
                      <div className="px-3">Car diagnostics (2 times)</div>
                    </div>
                    <div className="w-1/4 text-[1rem] mechcol">{NairaSign}23,000</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="">
            {!loaded ? <div>Loading...</div> :
              !data?.id ? <div>No Profile found</div> : <div className="w-full">
                <div className="relative w-full h-[20rem]">
                  <Imaged src={`${data?.profile_image}`} className="object-cover" />
                </div>
                <hr className='my-4' />
                <div className="mr-2 font-bold">Customer review</div>

                <div className="flex items-start w-full justify-between my-5">
                  <div className="flex items-center gap-2">
                    <Imaged src={`/admin/img3.svg`} className='size-16' />
                    <div className="flex items-start  flex-col">
                      <div className="">Jimmi Daniels</div>
                      <div className="text-[.7rem]">Lexus ix250 2019 user</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {new Array(5).fill(0).map((item: any, i: any) => (
                        <FaStar className='text-orange-400' key={i} />
                    ))}
                    <div className="ml-2">4.8</div>
                  </div>
                </div>
                <div className="">“These Toyota brake pads are a game-changer for my Lexus ix250 2019! The braking performance is exceptional, offering smooth and responsive stops every time. I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners! I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners! thanks to NSpare. I highly recommend these brake pads to fellow”</div>
                <hr className='mt-3' />
              </div>
              }
            </div>
          </div>
        </div>
      </ModalLayout>
  )
}
