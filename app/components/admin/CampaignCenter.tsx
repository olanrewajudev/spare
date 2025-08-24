

import { Apis, fetchUrl, postUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import Forminput from '~/utils/Forminput';
import { CatchError, Pags, Swals } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import ModalLayout from '~/utils/ModalLayout';
import { MenuItem } from '@mui/material';
import moment from 'moment';
import React, { useCallback, useEffect, useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { toast } from 'sonner';
import { useNavigate, useSearchParams } from 'react-router';


const OptionTypes = [
    { title: 'Mechanic', url: '?', tag: 'mechanic' },
    { title: 'Towing', url: '?subTag=towing', tag: 'towing' },
    { title: 'Vendor', url: '?subTag=vendor', tag: 'vendor' },
]

type valuesProps = {
    name?: string
    image?: string
    is_active?: boolean
    start_date?: string
    end_date?: string
    discount_percentage?: number
    id?: number
    business?: {
        description: string
    }
    service?: {
        description: string
    }
}

type screenProps = {
    status: boolean
    data: valuesProps
}

type dataProps = {
    results?: valuesProps[]
    count?: number
}

const CampaignCenter = () => {
    const [loading, setloading] = useState(false)
    const [searchParams,] = useSearchParams()
    const navigate = useNavigate()
    const [forms, setForms] = useState(searchParams.get('subTag') ?? OptionTypes[0].tag)
    const [data, setData] = useState<dataProps>({})
    const [isLoading, setIsLoading] = useState(true)
    const [screen, setScreen] = useState<screenProps>({
        status: false,
        data: {}
    })
    const close = () => {
        setScreen({ status: false, data: {} })
    }

    const FetchData = useCallback(async () => {
        setIsLoading(true)
        try {
            if (!searchParams.get('subTag') || searchParams.get('subTag') === OptionTypes[0].tag) {
                const response = await fetchUrl(Apis.marketplace.mechanic_service_campaign)
                return setData(response)
            }
            if (searchParams.get('subTag') === OptionTypes[1].tag) {
                const response = await fetchUrl(Apis.marketplace.towing_service_campaign)
                return setData(response)
            }
            if (searchParams.get('subTag') === OptionTypes[2].tag) {
                const response = await fetchUrl(Apis.marketplace.vendor_campaign)
                return setData(response)
            }
        } catch (error) {
            toast.error(CatchError(error))
        } finally {
            setIsLoading(false)
        }
    }, [searchParams])

    useEffect(() => { FetchData() }, [FetchData])

    function handleSelection(e: React.ChangeEvent<HTMLInputElement>) {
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
            if (!searchParams.get('subTag') || searchParams.get('subTag') === OptionTypes[0].tag) {
                await postUrl(`${Apis.mechanics.campaign}${screen.data?.id}/activate/`, {})
            }
            if (searchParams.get('subTag') === OptionTypes[1].tag) {
                await postUrl(`${Apis.towing_service.campaign}${screen.data?.id}/activate/`, {})
            }
            if (searchParams.get('subTag') === OptionTypes[2].tag) {
                await postUrl(`${Apis.vendor.campaigns}${screen.data?.id}/activate/`, {})
            }
            toast.success('Campaign successfully updated')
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
                    <div className="text-[1.4rem]">Ad Center</div>
                    <div className="py-2 px-4 bg-[#f9f5ff] text-xs font-semibold text-[#6941C6] rounded-full ">{data?.count?.toLocaleString()} ads
                    </div>
                </div>
                <div className="flex items-center gap-6 justify-end text-sm w-full">
                    <Forminput
                        name="form"
                        isError=""
                        value={forms}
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
                                    <div> <div className="size-5 rounded-md border border-zinc-400 cursor-pointer"></div> </div>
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
                        {data?.results?.map((item, i: number) => {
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
                                        {item.discount_percentage}%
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
                        {Pags.map((item: string, index: number) => (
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
                                <Imaged onClick={close} className='cursor-pointer size-10' src={'/admin/arrow-bk.svg'} />
                                <div className="relative size-12"> <Imaged src={screen.data?.image || ''} className="object-cover rounded-full" /> </div>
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
                                        <div className="mt-5 w-full  rounded-xl border p-3">
                                            {screen.data?.service?.description ?? screen.data?.business?.description}
                                        </div>
                                    </div>
                                </div>
                                <div className="relative w-full h-44 mt-7 whitespace-pre-wrap">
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

export default CampaignCenter