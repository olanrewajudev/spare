
import { Pags } from '~/utils/functions';
import { Apis, fetchUrl, postUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import Forminput from '~/utils/Forminput';
import { CatchError, Swals } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import ModalLayout from '~/utils/ModalLayout';
import { MenuItem } from '@mui/material';
import moment from 'moment';
import React, { useCallback, useEffect, useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { toast } from 'sonner';
import { useNavigate, useSearchParams } from 'react-router';
import type { priorityProps } from 'global';

const OptionTypes = [
    { title: 'Mechanic', url: '?', tag: 'mechanic' },
    { title: 'Towing', url: '?subTag=towing', tag: 'towing' },
    { title: 'Vendor', url: '?subTag=vendor', tag: 'vendor' },
]

type dataProps = {
    results?: priorityProps[]
    count?: number
}

type screenProps = {
    data: priorityProps,
    status: boolean
}

const PriorityCenter = () => {
    const [loading, setloading] = useState(false)
    const [searchParams, ] = useSearchParams()
    const navigate = useNavigate()
    const [forms, setForms] = useState(searchParams.get('subTag') ?? OptionTypes[0].tag)
    const [data, setData] = useState<dataProps>({})
    const [isLoading, setIsLoading] = useState(true)
    const [screen, setScreen] = useState<screenProps>({
        status: false,
        data: {}
    })
    const close = () => {
        setScreen({
            status: false,
            data: {}
        })
    }

    const FetchData = useCallback(async () => {
        setIsLoading(true)
        try {
            let response;
            if (!searchParams.get('subTag') || searchParams.get('subTag') === OptionTypes[0].tag) {
                response = await fetchUrl(Apis.marketplace.mechanic_service_listing)
            }
            if (searchParams.get('subTag') === OptionTypes[1].tag) {
                response = await fetchUrl(Apis.marketplace.towing_service_listing)
            }
            if (searchParams.get('subTag') === OptionTypes[2].tag) {
                response = await fetchUrl(Apis.marketplace.vendor_priority_listing)
            }
            return setData(response)
        } catch (error) {
            toast.error(CatchError(error))
        }finally {
            setIsLoading(false)
        }
    }, [searchParams])

    useEffect(() => { FetchData() }, [FetchData])

    function handleSelection(e: React.ChangeEvent<HTMLSelectElement>) {
        if (!e.target.value) return false
        setForms(e.target.value)
        const getTag = searchParams.get('tag')
        if (!getTag) {
            navigate(`?subTag=${e.target.value}`)
        } else {
            navigate(`?tag=${getTag}&subTag=${e.target.value}`)
        }
    }

    async function HandleStatusChange() {
        setloading(true)
        try {
            if(!searchParams.get('subTag') || searchParams.get('subTag') === OptionTypes[0].tag) {
                await postUrl(`${Apis.mechanics.priority_listing}${screen.data?.id}/activate/`, {})
            }
            if(searchParams.get('subTag') === OptionTypes[1].tag) {
                await postUrl(`${Apis.towing_service.priority_listing}${screen.data?.id}/activate/`, {})
            }
            if(searchParams.get('subTag') === OptionTypes[2].tag) {
                await postUrl(`${Apis.vendor.priority_listing}${screen.data?.id}/activate/`, {})
            }
            toast.success('Priority listing successfully updated')
            FetchData()
            return close()
        } catch (error) {
            Swals('Error', `Error occured: ${CatchError(error)}`, 'error')
        } finally {
            setloading(false)
        }
    }

    if (isLoading) return <div>Loading...</div>

    return (
        <div className="w-full rounded-xl py-4 my-10 border">
            <div className="flex items-center justify-between w-full px-4 ">
                <div className="flex items-center gap-3 w-full ">
                    <div className="text-[1.4rem]">Priority Listing</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">{data?.count?.toLocaleString()} Listings
                    </div>
                </div>
                <div className="flex items-center gap-6 justify-end text-sm w-full">
                    <Forminput
                        value={forms}
                        name="form"
                        isError=""
                        formtype="select"
                        onChange={handleSelection}
                    >
                        {OptionTypes.map((item: any, index: any) => (
                            <MenuItem key={index} value={item.tag}>{item.title}</MenuItem>
                        ))}
                    </Forminput>
                    <button className='truncate'>See all</button>
                </div>
            </div>

            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            <th scope="col" className="px-4 py-3 ">
                                <div className="flex items-center gap-3">
                                    <Imaged src={`/admin/checkbox.svg`} className='size-8' />
                                    <div className="checkbox-all-search font-light " >Name</div>
                                </div>

                            </th>
                            <th scope="col" className=" px-6 py-3">
                                <div className="">Discount</div>
                            </th>
                            <th scope="col" className="px-6  py-3">
                                Open Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Closed Date
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.results?.map((item: any, i: any) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b `}>
                                    <td className="px-4 py-4 ">
                                        <div className="flex items-center gap-3 w-full">
                                            <div> <div className="size-5 rounded-md border border-zinc-400 cursor-pointer"></div> </div>
                                            <div className="flex items-center gap-3">
                                                <div className="relative size-12"> <Imaged src={item?.image || ''} className="object-cover rounded-full" /> </div>
                                                <div className="">{item.name}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.discount_percentage ?? 0}%
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {moment(item.start_date).format('DD MMM YYYY')}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {moment(item.end_date).format('DD MMM YYYY')}
                                    </td>
                                    <td className="px-4 py-4 text-sm flex items-center justify-start font-semibold">
                                        <div className={`${!item.is_active ? 'bg-[#fff1f3] text-[#df809d]' : 'bg-[#ecfdf3] text-[#027A48]'} flex items-center gap-2 px-3 py-1 rounded-full text-[.7rem] text-center`}>
                                            <div className={`w-2 h-2 rounded-full ${!item.is_active ? 'bg-[#f75379] ' : 'bg-[#12B76A] '}`}></div>
                                            {item.is_active ? 'Active' : 'In-active'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 cursor-pointer" onClick={() => setScreen({ status: true, data: item })}>
                                        <div className="text-[.7rem] text-[#866686]">view more</div>
                                    </td>
                                </tr>

                            )

                        })}

                    </tbody>
                </table>
                <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                    <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <IoArrowBack className='mt-1' /> <div className="">previous</div>
                    </div>
                    <div className="flex item-center gap-3">
                        {Pags.map((item: any, index: any) => (
                            <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-semibold' : ''}`}>
                                {item}
                            </div>
                        ))}
                    </div>
                    <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <div className="">next</div> <IoArrowForward className='mt-1' />
                    </div>
                </div>
            </div>

            {screen.status &&
                <ModalLayout closeview={close}>
                    <div className="w-full flex items-center justify-between ">
                        <div className="max-w-xl mx-auto bg-white  rounded-md p-8">
                            <div className="flex items-center gap-4">
                                <Imaged onClick={close} className='cursor-pointer size-8' src={'/admin/arrow-bk.svg'} />
                                <div className="relative size-12"> <Imaged src={screen.data?.image|| ''} className="object-cover rounded-full" /> </div>
                                <div className="">{screen.data?.name}</div>
                            </div>
                            <div className="flex items-base gap-3 my-5">
                                <div className="">Promo advert</div>
                                <div className={`py-1 px-3 w-fit  rounded-full text-xs font-medium ${screen.data?.is_active ? 'bg-green-100/70 text-green-700' : 'bg-red-100/70 text-red-700'}`}>{screen.data?.is_active ? 'Active' : 'In-active'}</div>
                            </div>
                            <div className="my-5">Open date: {moment(screen.data?.start_date).format('DD MMM YYYY')} | Close date: {moment(screen.data?.end_date).format('DD MMM YYYY')}</div>

                            <div className="w-full rounded-xl p-4 border">
                                <div className="flex items-start justify-between flex-col">
                                    <div className="flex items-start flex-col gap-2">
                                        <div className="">Ad details</div>
                                        <div className="mt-5 w-full  rounded-xl border p-3 whitespace-pre-wrap">
                                            {screen.data?.service?.description ?? screen?.data?.business?.description}
                                        </div>
                                    </div>
                                </div>
                                <div className="relative w-full h-44 mt-7">
                                    <Imaged src={screen.data?.image || ''} className='object-cover rounded-2xl' />
                                </div>
                                <Formbutton title="Activate" onClick={HandleStatusChange} loading={loading} />

                            </div>
                        </div>
                    </div>
                </ModalLayout>}
        </div>
    )
}

export default PriorityCenter