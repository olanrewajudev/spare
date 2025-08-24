import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { FaArrowLeft, FaStar } from 'react-icons/fa6'
import { useNavigate } from 'react-router'
import Footer from '~/components/general/Footer'
import { Apis, fetchUrl, postUrl, patchUrl,  } from '~/services/Apis' 
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'

export default function TowingCheckoutServiceRequestPage({ params }: { params: { id: string } }) {
  const id = params.id;
  const navigate = useNavigate()
  const [decline_reason, setDeclineReason] = useState('')
  const [errors, setErrors] = useState<{ tag: string; content: string }>({ tag: '', content: '' })
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [shows, setShows] = useState(false)
  const [opens, setOpens] = useState(false)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [`auth-towing_service_appointment-single-${id}`],
    queryFn: async () => {
      const response = await fetchUrl(`${Apis.towing_service.appointments}${id}/`)
      return response
    }
  })

  async function HandleDeclinging(e: any) {
    e.preventDefault()
    if (!decline_reason) return setErrors({tag: 'decline_reason', content: 'Provide a reason for declinging this request'})
    setErrors({tag: '', content: ''})
  setLoading(true)
  const datatoSend = {
    decline_reason
  }
    try {
      const response = await postUrl(`${Apis.towing_service.appointments}${id}/decline/`, datatoSend)
      Swals('Request Successful', `You have successfully decline this request`, 'success')
      console.log(response)
      refetch()
      return setShows(false)
    } catch (error) {
      Swals('Request failed', `${CatchError(error)}`, 'error')
    }finally {
      setLoading(false)
    }
  }

  async function HandleAcceptance(e: any) {
    e.preventDefault()
    if (!amount) return setErrors({tag: 'amount', content:'Provide the amount for this request'})
    setErrors({tag: '', content: ''})
    setLoading(true)
    const formData = {
      service_charge: amount
    }
      try {
        const response = await patchUrl(`${Apis.towing_service.appointments}${id}/`, formData)
        Swals('Request Successful', `You have successfully accepted this request`, 'success')
        console.log(response)
        refetch()
        return setShows(false)
      } catch (error) {
        Swals('Request failed', `${CatchError(error)}`, 'error')
      }finally {
        setLoading(false)
      }
  }

  if (isError) return navigate('/towing')


  if (isLoading) return (
    <div className='my-20 text-center text-primary'>Loading Data...</div>
  )


  return (
    <>
      <div className='w-11/12 mx-auto lg:w-10/12 my-12'>
        <div className="w-full flex items-left gap-5 flex-col">

          <div onClick={() => navigate('')} className="flex items-center gap-2 w-fit text-primary cursor-pointer">
            <FaArrowLeft />
            <div className="">Your service request</div>
          </div>
          <div className="flex items-center gap-2">
            <h1 className='md:text-[2rem] font-bold text-[1.5rem]'>Regular towing </h1>
          </div>
          <h4 className='font-bold main'>{data?.car_issue}</h4>
          <div className="flex flex-col md:flex-row lg:items-center gap-2 w-full">
            <div className="bg-[#ecfdf3] flex items-center gap-2 px-2 rounded-full w-fit py-1">
              <div className="bg-green-500 text-3xl shadow-sm w-2 h-2 rounded-full"></div>
              <p className="font-light text-xs">Lincensed</p>
            </div>
            <div className="flex gap-2 items-center mr-2">
              <div> <CiLocationOn className='text-sm' /> </div>
              <p className='md:text-sm text-xs'> {data?.service_address}</p> |
            </div>
            <div className="flex items-center">
              <div className="flex items-center ml-2">
                {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className="text-orange-400" />)}
              </div>
              <p className='md:text-sm text-xs'>(4.6) stars .</p>
              <p className='md:text-sm text-xs'>10 reviews</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Type of service: <span className='text-[#667085] font-light'>Regular towing</span></h2> | 
            <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Request Status: <span className='text-[#667085] font-light'>{data?.status}</span></h2> | 
            <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Payment Status: <span className='text-[#667085] font-light'>{data?.payment_status}</span></h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2">
             <div className="size-10 relative"> <Imaged className="object-cover rounded-full" src={data?.car_owner?.profile_image} /> </div>
             <div className="">{data?.car_owner?.full_name}</div>
            </div>
            <div className="">|</div>
            <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Your Car: <span className='text-[#667085] font-light'>{data?.vehicle_year} {data?.vehicle_make}, {data?.vehicle_model}</span></h2>
            
          </div>
        </div>
      {data?.status === 'Requesting' &&  <div className="w-full px-5 py-5 rounded-xl shadow-xl border mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-3  items-center ">
            <button onClick={() => setShows(true)} className='w-full h-full border py-3 rounded-md'>Discard service request</button>
            <button onClick={() => setOpens(true)} className='w-full h-full border rounded-md mainbg text-white flex py-3 items-center justify-center'>Set service charge</button>
          </div>
        </div>}
      </div>

      {/* decline request */}
      {shows && <ModalLayout closeview={() => setShows(false)}>
        <div className="bg-white p-4 md:p-8 rounded-xl">
          <div className="size-20 relative">
            <Imaged src="/user/pays.svg"className="object-contain" />
          </div>
          <div className="font-semibold text-xl">Are you sure you want to discard towing request?</div>
          <div className="text-slate-500 mb-5">Discarding requests might affect you NSpare rating?</div>
          <form onSubmit={HandleDeclinging}>
            <Forminput
              name="decline_reason"
              isError={errors.tag === 'decline_reason' ? errors.content : ''}
              value={decline_reason}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDeclineReason(e.target.value)}
              content="Reason for service discard"
            />
            <div className="grid grid-cols-2 gap-5 mt-5">
              <div>
                <button onClick={() => setShows(false)} type="button" className="border border-zinc-400 rounded-lg py-3.5 w-full mt-6 px-4">Cancel</button>
              </div>
              <Formbutton title="Yes, discard" className="bg-red-600" loading={loading} />
            </div>
          </form>
        </div>
      </ModalLayout>}

      {/* accept request */}
      {opens && <ModalLayout closeview={() => setOpens(false)}>
        <div className="bg-white p-4 md:p-8 rounded-xl">
          <div className="size-20 relative">
            <Imaged src="/user/back.svg"className="object-contain" />
          </div>
          <div className="font-semibold text-xl">Set towing service charge</div>
          <div className="text-slate-500 mb-5">How much do you want to charge for this regular towing based on customer location?</div>
          <form onSubmit={HandleAcceptance}>
            <Forminput
              name="amount"
              isError={errors.tag === 'amount' ? errors.content : ''}
              value={amount}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(e.target.value)}
              content="Enter amount"
            />
              <div className="font-medium">
                Recommended amount based on location: {NairaSign}
                {!amount ? 0 : parseFloat(amount)?.toLocaleString()}
              </div>
            <div className="grid grid-cols-2 gap-5 mt-5">
              <div>
                <button onClick={() => setOpens(false)} type="button" className="border border-zinc-400 rounded-lg py-3.5 w-full mt-6 px-4">Cancel</button>
              </div>
              <Formbutton title="Save" loading={loading} />
            </div>
          </form>
        </div>
      </ModalLayout>}

      <Footer />
    </>
  )
}


