 
import AllTrends from '~/components/mechanic/AllTrends'
import AppointmentTable from '~/components/mechanic/AppointmentTable'
import { trends } from '~/components/mechanic/mechutils'
import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
 import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { Link } from 'react-router'

const MechanicUserPage = () => {
  const {profile} = useSelector((state: RootState) => state.data)
  const [active, setActive] = useState(trends[0].path || undefined)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['auth-mechanic/requests-dashboard'],
    queryFn: async () => {
      const response = await fetchUrl(`${Apis.mechanics.appointments}?limit=${9}`)
      const response2 = await fetchUrl(Apis.mechanics.appointments_booking_insights)
      return {
        all: response,
        insights: response2,
      }
    }
  })


  const selectName = (i: React.SetStateAction<string | undefined>) => {
    setActive(i)
  }
  return (
    <div className=' w-11/12  mx-auto  mt-6 py-3'>
      <div className="w-full ">
        <div className="w-full h-20  mx-auto md:flex items-start justify-between">
          <div className="flex items-left flex-col gap-1">
            <div className="md:text-[1.8rem] text-xl font-medium">Welcome back, {profile.first_name} {profile.last_name}</div>
            <div className="mechcol md:text-[1rem] text-sm">Track and manage your orders and inventory</div>
          </div>
          <div className="flex items-center border mt-2 md:mt-0 px-2 h-10 gap-1 rounded-md">
            <Imaged src={`/mechuser/search.svg`} width={20} alt='NSpare' className='cursor-pointer' height={20} />
            <input type="text" className=' pl-1 outline-none w-full  h-full' placeholder='search' />
          </div>
        </div>

        <div className="w-full h-fit py-3 mt-5  ">
          <div className="md:flex items-center justify-between">
            <div className="font-bold text-[1.4rem]">Insights</div>
            <div className="overflow-x-auto">
              <div className="flex items-center text-center w-fit border  h-10 mt-2 md:mt-0  rounded-md">
                {trends.map((item, i) => (
                  <div onClick={() => selectName(item.path)} className={` ${active === item.path ? 'mainbg text-white rounded-sm border-r-none' : ''} cursor-pointer text-xs md:text-sm truncate flex items-center justify-center px-4 h-full ${i !== trends.length - 1 ? 'border-r rounded-s-sm' : 'rounded-e-sm '}`} key={i}>{item.name}</div>
                ))}
              </div>
            </div>
          </div>
          <div className="">
            {active === 'all' && <>
              <AllTrends />
            </>}
            <div className="w-full mt-5 md:flex items-start justify-between gap-2">
              <div className="md:w-[70%]">
                <div className="w-full flex items-center justify-between">
                  <h1 className='font-bold'>Appointment schedule</h1>
                  <Link to="/mechuser/schedule" className="text-[.9rem]  text-[#6941C6]">All appointments</Link>
                  <Imaged src={`/mechuser/arrow-right.svg`} width={20} alt='NSpare' className='cursor-pointer' height={20} />
                </div>
                <div className="mt-4  border w-full p-5 rounded-xl">
                  <AppointmentTable dataSize={10} />
                </div>
              </div>
              <div className="md:w-[30%] mt-5 lg:mt-0">
                <div className="w-full  flex items-center justify-between">
                  <h1 className='font-bold'>Service requests</h1>
                  <Link to={`/mechuser/requests`} className=" cursor-pointer flex items-center gap-1 px-2 py-.3 ">
                    <div className="text-[.9rem]  text-[#6941C6]">See all</div>
                    <Imaged src={`/mechuser/arrow-right.svg`} width={20} alt='NSpare' className='cursor-pointer' height={20} />
                  </Link>
                </div>

                <div className="mt-4 w-full  border rounded-xl">
                  {isLoading && <div className="text-center">Loading Data....</div>}
                  {data?.all?.results?.map((item: any, i: number, arr: any) => (
                    <div className={`w-11/12 mx-auto border-b last:border-none border-slate-300 py-2.5`}
                      key={i}>
                      <div className={`flex items-start flex-col`}>
                        <div className="flex w-full items-start justify-between" >
                          <Link to={`/mechuser/requests?query=${item.id}`}>
                            <div
                              className="flex items-start gap-2 cursor-pointer">
                              <div className="size-12 relative">
                                <Imaged src={`${item?.car_owner?.profile_image ?? '/'}`} fill className="object-cover rounded-full" />
                              </div>
                              <div className={`flex text-xs items-left gap-3 flex-col lg:text-sm`}>
                                <div className="">
                                  <div className="truncate">{item?.car_owner?.full_name}</div>
                                  <div className="truncate">{item?.car_owner?.phone_number}</div>
                                  <div className="truncate">{item?.status}</div>
                                </div>
                                <div className="text-slate-500 text-xs truncate">{item?.service_address}</div>
                              </div>
                            </div>
                          </Link>
                          {item?.status === 'Requesting' && <div className="flex items-center gap-2">
                            <Imaged onClick={() => console.log(item)} src={`/mechuser/check-big.svg`} className='cursor-pointer' width={30} height={100} />
                            <Imaged onClick={() => console.log(item)} src={`/mechuser/cancel-big.svg`} className='cursor-pointer' width={30} height={100} />
                          </div>}
                        </div>
                        <div className="flex items-center flex-wrap text-xs gap-3 justify-between">
                          <div className="px-3 py-1 rounded-full bg-[#f2f4f7]">{item?.service_data?.category?.slice(0, 25) ?? item?.car_issue?.slice(0, 25)}...</div>
                          <div className="flex items-center gap-3">
                          <div> <div className="w-2 h-2 self-center rounded-full bg-[#98a2b3]"></div> </div>
                          <div className="truncate">{item?.vehicle_make} {item?.vehicle_model} {item?.vehicle_year}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MechanicUserPage