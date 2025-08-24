
import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa6'
import { Link, useNavigate, useParams } from 'react-router'

export default function MechanicCheckout() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const { data, isLoading, isError } = useQuery({
    queryKey: [`marketplace-mechanic_service_request-${slug}`],
    queryFn: async () => {
      const response = await fetchUrl(`${Apis.marketplace.mechanic_service_request}${slug}/`)
      const mechs = await fetchUrl(`${Apis.marketplace.mechanics}${response?.mechanic}/`)
      return {
        mechanic: mechs,
        request: response
      }
    }
  })

  if (isError) return navigate('/mechanics')


  if (isLoading) return (
    <div className='my-20 text-center text-primary'>Loading Data...</div>
  )

  if(!isLoading && !data) return (
    <div className='my-20 text-center text-primary'>Invalid request accessing page resources</div>
  )

  if(!isLoading && data) return (
    <div className='w-11/12 mx-auto lg:w-10/12 my-12'>
      <div className="w-full flex items-left gap-5 flex-col">

        <div className="flex items-center gap-2">
          <h1 className='md:text-[2rem] font-bold text-[1.5rem]'>Service request submitted successfully! </h1>
          <Imaged src={`/mechanic/tick.svg`} width={56} height={100} alt="NSpare" />
        </div>
        <h4 className='font-bold main'>{data?.request?.car_issue}</h4>
        <div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
          <div className="bg-[#ecfdf3] flex items-center gap-2 px-2 rounded-full w-fit py-1">
            <div className="bg-green-500 text-3xl shadow-sm w-2 h-2 rounded-full"></div>
            <div className="font-light text-xs">{data?.mechanic?.status}</div>
          </div>
          <div className="flex items-center mr-2">
            <CiLocationOn className='text-sm' />
            <div className='md:text-sm text-xs'>{data?.mechanic?.state}, {data?.mechanic?.address} |</div>
            <div className="">
              <div className="flex items-center ml-2">
                {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className="text-orange-400" />)}
              <div className='md:text-sm text-xs'>(4.6) stars .</div>
              <div className='md:text-sm text-xs'>10 reviews</div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Type of service: <span className='text-[#667085] font-light'>{data?.mechanic?.business_type} |</span></h2>
          <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Mechanic: <span className='text-[#667085] font-light'>{data?.mechanic?.name}</span></h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Your Car: <span className='text-[#667085] font-light'>{data?.request?.vehicle_year} {data?.request?.vehicle_make}, {data?.request?.vehicle_model} |</span></h2>
          <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Your Location: <span className='text-[#667085] font-light'>{data?.request?.service_address}</span></h2>
        </div>
        <h2 className='text-[1rem] main font-bold'>We’ll notify you when your request has been accepted by {data?.mechanic?.name}</h2>
      </div>
      <div className="w-full px-5 py-5 rounded-xl shadow-xl border mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-3 items-center ">
          <button onClick={() => window.history.back()} className='w-full py-3 h-full border rounded-md'>Cancel</button>
          <Link to="/" className='w-full py-3 h-full border rounded-md mainbg text-white flex items-center justify-center'>Explore NSpare</Link>
        </div>
      </div>
    </div>
  )
}

