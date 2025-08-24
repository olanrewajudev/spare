"use client"
import DeclineRequest from '~/components/mechanic/DeclineRequest'
import MechanicAppointmentModal from '~/components/mechanic/MechanicAppointmentModal'
import { Apis, fetchUrl } from '~/services/Apis'
import { CatchError, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useQuery } from '@tanstack/react-query'
import { Image } from 'antd'
import moment from 'moment'
import React, { Suspense, useCallback, useEffect, useState } from 'react'
import { FaArrowLeft } from 'react-icons/fa6'
import { useSelector } from 'react-redux'
import { useNavigate, useSearchParams } from 'react-router'
import type { RootState } from '~/lib/store'

function MechRequestPage({ searchParams }: { searchParams: URLSearchParams }) {
  const navigate = useNavigate()
  const [details, setDetails] = useState({})
  const [views, setViews] = useState(1)
  const [screen, setScreen] = useState({})
  const [opens, setOpens] = useState({ status: false, data: {} })
  const [loads, setLoads] = useState(false)
  const [mobileView, setMobileView] = useState(searchParams.get('query') || '')
  const { business } = useSelector((state: RootState) => state.data)
  const [opened, { close, open }] = useDisclosure(false)


  const { data, isLoading, refetch } = useQuery({
    queryKey: ['auth-mechanic/requests'],
    queryFn: async () => {
      return await fetchUrl(Apis.mechanics.appointments)
    }
  })

  const FetchRequest = useCallback(async () => {
    try {
      const query = searchParams.get("query")
      if (query) {
        const response = await fetchUrl(`${Apis.mechanics.appointments}/${query}`)
        setLoads(false)
        return setDetails(response)
      }
    } catch (error) {
      console.log(error)
      Swals('Request failed', `${CatchError(error)}`, 'error')
    }
  }, [searchParams])

  useEffect(() => {
    FetchRequest()
    // eslint-disable-next-line
  }, [FetchRequest])

  function OpenSmall(id: any, small: any) {
    return setMobileView(id)
  }

  function CloseRequestTab() {
    setMobileView('')
    navigate(`?`)
  }

  function DispatchData(values: any) {
    navigate(`?query=${values.id}`)
    setDetails(values)
    setLoads(true)
    setTimeout(() => {
      setLoads(false)
    }, 1000);
  }

  function HandleDeclining(values: {}) {
    setOpens({ status: true, data: values })
  }

  function HandleDetailing(values: React.SetStateAction<{}>) {
    open()
    setScreen(values)
  }

  function closeAppointment() {
    setScreen({})
    close()
  }

  if (isLoading) return (
    <div className='my-20 text-center text-primary'>Loading Data...</div>
  )

  function SingleSideRequest({ i, item, small, arr }: any) {
    return (
      <div className={`w-11/12 mx-auto   ${i !== arr.length - 1 ? 'border-b py-5' : 'pt-5'}`}>
        <div className={`flex items-start flex-col`}>
          <div className="flex w-full items-start justify-between" >
            <div
              onClick={() => { DispatchData(item,); OpenSmall(item.id, small) }}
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
            {item?.status === 'Requesting' && <div className="flex items-center gap-2">
              <Imaged onClick={() => HandleDetailing(item)} src={`/mechuser/check-big.svg`} className='cursor-pointer' width={32} height={40} />
              <Imaged onClick={() => HandleDeclining(item)} src={`/mechuser/cancel-big.svg`} className='cursor-pointer' width={30} height={40} />
            </div>}
          </div>
          <div className="flex items-center text-xs gap-3 justify-between">
            <div className="px-3 py-1 rounded-full bg-[#f2f4f7]">{item?.service_data?.category?.slice(0, 25) ?? item?.car_issue?.slice(0, 25)}...</div>
            <div className="w-2 h-2 self-center rounded-full bg-[#98a2b3]"></div>
            <div className="truncate">{item?.vehicle_make} {item?.vehicle_model} {item?.vehicle_year}</div>
          </div>
        </div>
      </div>
    )
  }


  function SideRequests({ data, small }: any) {
    return (
      data?.results?.map((item: { id: string }, i: number, arr: any) => (
        !small ? <SingleSideRequest item={item} i={i} key={i} arr={arr} small={small} /> :
          mobileView !== item.id &&
          <SingleSideRequest item={item} i={i} key={i} arr={arr} small={small} />
      ))
    )
  }

  function SideRightRequest() {
    return (
      <>
        {loads && <div className="text-center my-20">Loading Data...</div>}
        {!loads && <div>
          {searchParams.get('query') ? <div className="">
            <div className="font-bold mb-2 text-sm md:text-base">ID {details?.id}</div>
            <div className="text-sm md:text-base">Booking placed on {moment(details?.created_at).format('MMMM, DD YYYY')} {moment(details?.created_at).format('hh:mm a')}</div>

            <hr className='my-7' />
            <div className="text-[1rem]">Customer Information</div>
            <div className="mt-5 w-full ">
              <div className={`flex items-start flex-col gap-6`}>
                <div className="flex w-full items-start justify-between" >
                  <div className="flex items-start gap-2 cursor-pointer">
                    <div>
                      <div className="relative size-12">
                        <Imaged src={`${details?.car_owner?.profile_image ?? '/'}`} fill className="object-cover rounded-full" />
                      </div>
                    </div>
                    <div className={`flex text-xs items-left flex-col lg:text-sm`}>
                      <div className="grid grid-cols-5 items-center">
                        <div className=" col-span-3">{details?.car_owner?.full_name}</div>
                        <div className="flex items-center justify-end gap-2 col-span-2">
                          <div className="size-10 relative"> <Imaged src={`/mechuser/frame1.svg`} className='cursor-pointer' fill /> </div>
                          <div className="size-10 relative"> <Imaged src={`/mechuser/frame2.svg`} className='cursor-pointer' fill /> </div>
                          <div className="size-10 relative"> <Imaged src={`/mechuser/frame3.svg`} className='cursor-pointer' fill /> </div>
                        </div>
                      </div>

                      <div className="">{details?.car_owner?.phone_number}</div>
                      <div className="text-xs ">Status: {details?.status}</div>
                      <div className="text-slate-500 text-xs ">{details?.service_address}</div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center text-xs gap-3 justify-between">
                  <div className="flex items-center gap-3">
                    <div className="px-3 py-1 rounded-full bg-[#f2f4f7]">{details?.service_data?.category ?? details?.car_issue}</div>
                    <div className="w-2 h-2 self-center rounded-full bg-[#98a2b3]"></div>
                  </div>
                  <div className="">{details?.vehicle_make} {details?.vehicle_model} {details?.vehicle_year}</div>
                  <div className="">Payment Status: <span className={`${details?.payment_status === 'Success' ? 'bg-green-200/50 text-green-600' : 'bg-slate-200/50 text-slate-600'} py-1.5 px-3 rounded-sm font-medium`}>{details?.payment_status}</span> </div>
                </div>
                {details?.status === 'Requesting' && <div className="items-center grid grid-cols-2 lg:grid-cols-3 gap-3 ">
                  <button onClick={() => HandleDetailing(details)} className='px-4 py-2.5 rounded-lg text-white mainbg text-xs md:text-[.9rem]'>Confirm appointment</button>
                  <button onClick={() => HandleDeclining(details)} className='px-4 py-2.5 rounded-lg text-xs md:text-[.9rem] bg-[#f2f4f7] border'>Decline request</button>
                  <button className='px-4 py-2.5 rounded-lg text-xs lg:text-[.9rem] border'>Reschedule</button>
                </div>}
              </div>
            </div>
            <hr className='my-10' />
            <div className="w-full flex items-start flex-col gap-4 ">
              <div className="">Booking summary</div>
              <div className="flex items-center gap-2">
                <div className="uppercase">attached files:</div>
                {details?.vehicle_documents?.length > 1 && <button
                  onClick={() => views === 1 ? setViews(details?.vehicle_documents?.length) : setViews(1)}
                  className='text-[#9E77ED] text-[.9rem]'>{views === 1 ? <span>View more ({details?.vehicle_documents?.length - 1})</span> : <span>View less</span>}</button>}
              </div>
              {details?.vehicle_documents?.length > 0 && <div className="flex flex-wrap gap-2">
                {new Array(views).fill(0).map((item, index) => (
                  <div key={index} className='relative'>
                    <Image alt="NSpare" src={`${details?.vehicle_documents[index]}`} width={"14rem"} height="14rem" className="object-cover" />
                  </div>
                ))}
              </div>}
              <div className="">Car Issue:</div>
              <div className="px-2 py-3 rounded-xl w-full lg:w-3/4 h-40 border ">
                <div className="text-[.9rem]">{details?.car_issue} </div>
              </div>
            </div>
          </div> : <div className='my-20 text-center'>Select a  request to view information</div>}
        </div>}
      </>
    )
  }

  return (
    <>
      <Modal opened={opened} onClose={close} size="lg" withCloseButton={false}>
        <MechanicAppointmentModal FetchRequest={FetchRequest} refetch={refetch} data={screen} closeview={closeAppointment} />
      </Modal>
      {opens.status && <DeclineRequest FetchRequest={FetchRequest} refetch={refetch} data={opens.data} closeview={() => setOpens({ status: false, data: {} })} />}
      <div className=''>
        <div className="lg:w-11/12 w-11/12 mx-auto ">
          <div className="flex flex-wrap items-center gap-2">
            <div className="font-bold text-[1.5rem] mt-2">Bookings</div>
            {(business && !business?.cac_documennt) && <div className="rounded-full py-1.5 px-2 font-medium bg-red-100 text-red-600 text-xs">You have a maximum of {business?.remaining_requests} bookings on your account. Upgrade by providing your CAC account to access unlimited bookings </div>}
          </div>
          {!mobileView && <div className="mt-3 w-full lg:hidden items-start gap-8">
            <div className="w-full border py-3 rounded-xl overflow-hidden">
              <SideRequests small={true} data={data} />
            </div>
          </div>}
          {mobileView && <>
            <div onClick={CloseRequestTab} className="flex items-center cursor-pointer gap-2 mt-3">
              <FaArrowLeft /> All Requests
            </div>
            <div className="w-full lg:hidden border py-3 px-3 mt-5 lg:mt-0 rounded-xl">
              <SideRightRequest />
            </div>
          </>}
          <div className="mt-3 w-full hidden lg:flex items-start gap-8">
            <div className="lg:w-[30%]  border py-3 rounded-xl overflow-hidden">
              <SideRequests small={false} data={data} />
            </div>
            <div className="lg:w-[70%] border py-3 px-3 mt-10 lg:mt-0 rounded-xl">
              <SideRightRequest />
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

function MechanicRequestPageMain() {
  const [searchParams] = useSearchParams()
  return (
    <Suspense>
      <MechRequestPage searchParams={searchParams} />
    </Suspense>
  )
}

export default MechanicRequestPageMain
