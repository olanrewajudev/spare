 import { ratings, reviews, trends } from '~/components/mechanic/mechutils'
import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa6'

const VendorReviewsPage = () => {
  const [active, setActive] = useState(trends[0].path || undefined)
  const selectName = (i: React.SetStateAction<string | undefined>) => {
    setActive(i)
  }

  const {data, isLoading} = useQuery({
    queryKey: ['auth-vendors-reviews'],
    queryFn: async () => {
      const response = await fetchUrl(`${Apis.vendor.reviews}`)
      return response
    },
  })

  if(isLoading) return (
    <div>Loading....</div>
  )
  return (
    <div className="w-11/12 mx-auto mt-3  pt-3 pb-10">
      <div className="md:flex items-center justify-between">
        <div className="font-bold text-[1.5rem]">Reviews</div>
        <div className="flex items-center text-center  w-fit border  h-10 mt-2 md:mt-0  rounded-md">
          {trends.map((item, i) => (
            <div onClick={() => selectName(item.path)} className={` ${active === item.path ? 'mainbg text-white rounded-sm border-r-none' : ''} text-[.9rem] lg:text[1rem] cursor-pointer  flex items-center justify-center px-4 h-full ${i !== trends.length - 1 ? 'border-r rounded-s-sm' : 'rounded-e-sm '}`} key={i}>{item.name}</div>
          ))}
        </div>
      </div>

      <div className="w-full flex items-center justify-between mt-14 md:w-[60%]">
        <div className="flex items-start flex-col gap-1">
          <h3 className='mechcol text-[.8rem]'>Review count</h3>
          <h3 className='font-bold text-[1.3rem]'>{data?.count}</h3>
          <div className="flex items-center gap-1 bg-[#ecfdf3] w-fit px-1 py-1 rounded-full">
            <Imaged src={`/mechuser/arrow.svg`} width={7} height={7} alt='NSpare' />
            <div className="text-green-600 text-[.6rem]">20.91% from last year</div>
          </div>
        </div>
        <div className="w-[2px] h-24 bg-gray-200 rounded-full "></div>
        <div className="flex items-start flex-col gap-1">
          <h3 className='mechcol text-[.8rem]'>Average rating</h3>
          <div className="flex items-center gap-2">
            <h3 className='font-bold text-[1.3rem]'>4.0</h3>
            <div className="flex items-center">
              {new Array(5).fill(0).map((item, i) => (
                <FaStar className='text-orange-400' key={i} />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[#ecfdf3] w-fit px-1 py-1 rounded-full">
            <Imaged src={`/mechuser/arrow.svg`} width={7} height={7} alt='NSpare' />
            <div className="text-green-600 text-[.6rem]">20.91% from last year</div>
          </div>
        </div>
        <div className="w-[2px] h-24 bg-gray-200 rounded-full  border"></div>
        <div className="flex flex-col items-start gap-1 w-[30%] px-2">
          {ratings.map((item, i) => (
            <div className="flex items-center gap-2 w-full" key={i}>
              <div className="text-[.7rem]">{item.no}</div>
              <FaStar className='text-[10px] mechcol' />
              <div style={{ width: item.width, backgroundColor: '#8e69de' }} className={`h-1.5 rounded-full `}></div>
              <div className="text-[.7rem]">{item.rate}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full mt-10 md:w-[75%] ">
        {data?.results?.map((item: any, i: number) => (
          <div key={i} className={`md:flex  items-start border-t gap-5 py-6`}>
            <div className="flex min-w-[25%] items-start  mb-4 md:mb-0 gap-2">
              <div className="relative size-10">
              <Imaged src={item?.user?.profile_image}className='rounded-full object-cover' />
              </div>
              <div className="flex items-start  flex-col">
                <h1 className='text-[.9rem] font-bold'>{item?.user?.first_name} {item?.user?.last_name}</h1>
                <div className="text-[.8rem]">{moment(item?.created_at).fromNow()}</div>
              </div>
            </div>
            <div className="md:flex items-start w-full flex-col gap-1">
              <div className="flex items-center text-orange-400">
                {new Array(item?.rating).fill(0).map((item, i) => (
                  <div className="" key={i}>
                    <FaStar className='' />
                  </div>
                ))}
              </div>
              <div className="w-full ">{item?.review}</div>
              <div className="font-light mt-3">Purchase</div>
              <div className="">{item?.product?.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VendorReviewsPage