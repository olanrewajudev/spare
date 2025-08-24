
import React, { Fragment, useCallback, useEffect, useState } from 'react'
import Forminput from '~/utils/Forminput'
import Imaged from '~/utils/Imaged'
import { MenuItem } from '@mui/material'
import { Apis, fetchUrl, patchUrl, postUrl } from '~/services/Apis'
import { BusinessTags, CatchError, dateFormat, NairaSign, Swals } from '~/utils/functions'
import { RiVerifiedBadgeLine } from "react-icons/ri";
import moment from 'moment'
import { useSelector } from 'react-redux'
import { FaArrowLeft } from 'react-icons/fa6'
import Formbutton from '~/utils/Formbutton'
import { toast } from 'sonner'
import ModalLayout from '~/utils/ModalLayout'
import PinForm from '~/utils/PinForm'
import { Link, useSearchParams } from 'react-router'
import type { RootState } from '~/lib/store'

type dataProps = {
    subscription?: string
    id?: number
    payment_status?: string
    name?: string
    start_date?: string
    end_date?: string
    image?: string
    is_active?: boolean
    discount_percentage?: number
}

type componentProps = {
    params: string
    dataValue: dataProps
    businessTag: string
    FetchData: () => void
}

type subProps = {
    name?: string
    duration_days?: number
    amount?: string
}

function AdsEditFormComponent({ params, dataValue, businessTag, FetchData }: componentProps) {
    const [subs, setSubs] = useState<subProps>({})
    const { business } = useSelector((state: RootState) => state.data)
    const [modal, setModal] = useState(false)
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    const [pins, setPins] = useState(['', '', '', ''])

    useEffect(() => {
        (async () => {
            const response = await fetchUrl(Apis.support.subscriptions)
            return setSubs(response.results.find((ele: { id: number }) => ele.id.toString() === dataValue?.subscription))
        })()
    }, [business, dataValue])

    function HandleActivation() {
        setModal(true)
    }

    async function HandleCheckout() {
        const formData = pins.join('')
        if (formData.length < 1) return setErrors({ tag: 'pin', content: 'Wallet pin is required' })
        if (formData.length < 4) return setErrors({ tag: 'pin', content: 'Wallet pin must be at least 4 digits' })
        const submitData = {
            pin: formData
        }
        setLoading(true)
        try {
            if (businessTag === BusinessTags[0]) {
                await postUrl(`${Apis.towing_service.campaign}${dataValue?.id}/checkout/`, submitData)
            }
            if (businessTag === BusinessTags[1]) {
                await postUrl(`${Apis.mechanics.campaign}${dataValue?.id}/checkout/`, submitData)
            }
            if (businessTag === BusinessTags[2]) {
                await postUrl(`${Apis.vendor.campaigns}${dataValue?.id}/checkout/`, submitData)
            }
            toast.success('Payment Successful')
            setModal(false)
            return FetchData()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>

            {modal && (
                <ModalLayout closeview={() => setModal(false)}>
                    <div className="flex w-full items-center justify-center  ">
                        <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full max-w-lg mx-auto">
                            <div className="flex items-start gap-3">
                                <Imaged src={'/mechanic/banknote.svg'} width={50} height={100} alt="NSpare" />
                                <div className="">
                                    <div className='text-[1rem] pr-8 font-semibold '>Pay subscription fee</div>
                                    <div>
                                        <div className="flex items-center  gap-2 text-xs">
                                            <input type="checkbox" className='' />
                                            <div>Don't show this again</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-5 mb-2 text-sm md:text-base">Provide your Transaction Pin</div>
                            <PinForm
                                pins={pins}
                                setPins={setPins}
                            />
                            {errors.tag === 'pin' && <div className="text-red-600">{errors.content}</div>}
                            <div className="grid grid-cols-3 gap-5">
                                <button onClick={() => setModal(false)} className="px-4 mt-6 py-1.5 border text-slate-500 rounded-md text-sm">Cancel</button>
                                <div className="col-span-2">
                                    <Formbutton loading={loading} onClick={HandleCheckout} title="Confirm" className={"!py-1.5"} />
                                </div>
                            </div>
                        </div>
                    </div>
                </ModalLayout>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div>
                    <div className="w-fit mb-10 mt-5 text-2xl"> <Link to={`?tag=${params}`}>  <FaArrowLeft /> </Link>  </div>
                    <div className="w-fit ml-auto mb-3">
                        {dataValue?.payment_status?.toLowerCase() === 'success' && <div className="bg-green-100 text-green-700 border border-green-500 text-sm p-2 rounded-lg">Payment Successful</div>}
                        {dataValue?.payment_status?.toLowerCase() === 'pending' && <div className="bg-red-100 text-red-700 border border-red-500 text-sm p-2 rounded-lg">Payment Pending</div>}
                    </div>
                    <div>
                        <div className="">Campaign Name</div>
                        <div className="border border-primary rounded-lg p-3">{dataValue?.name}</div>

                        <div
                            className={` flex items-start cursor-pointer mt-5 justify-between border-zinc-300 outline-none text-sm w-full rounded-lg  `}>
                            <div className="flex items-start gap-2 flex-col">
                                <h1 className='font-bold '>Budget Plan Subscription</h1>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 flex-col w-full">
                            <div
                                className={`w-full text-primary main py-4 cursor-pointer hover:scale-105 transition-all px-3 flex items-center justify-between`}>
                                <div className="flex items-center gap-3">
                                    <RiVerifiedBadgeLine className="text-xl" />
                                    <div className="font-bold text-[.8rem]">{subs?.name}</div>
                                </div>
                                <div className="text-[.9rem]">{`${NairaSign}${parseFloat(subs?.amount || '')?.toLocaleString()} - ${subs?.duration_days} day${subs?.duration_days === 1 ? '' : 's'}`}</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-3">
                            <div className="w-full">
                                <div className="">Start Date</div>
                                <div className="border border-primary p-3 rounded-lg">{moment(new Date(dataValue?.start_date ||'')).format('DD MMM YYYY')}</div>
                            </div>
                            <div className="w-full">
                                <div className="">End Date</div>
                                <div className="border border-primary p-3 rounded-lg">{moment(new Date(dataValue?.end_date || '')).format('DD MMM YYYY')}</div>
                            </div>
                        </div>
                        <div className="mt-5">
                            <div className="">Image Uploaded</div>
                            <div className="relative h-[10rem]">
                                <Imaged src={dataValue?.image || ''}className="w-full object-cover rounded-lg h-full" />
                            </div>
                        </div>
                        <div className="mt-5">Ads Discount</div>
                        <div className="border p-3 rounded-lg">{dataValue?.discount_percentage}%</div>
                        <div className="mt-5">
                            {dataValue?.payment_status?.toLowerCase() !== 'success' && <Formbutton onClick={() => dataValue?.is_active ? HandleActivation() : toast.warning('Ads not yet approved.')} className={dataValue?.is_active ? 'bg-purple' : 'bg-zinc-400'} title="Pay subscription fee" />}
                            <Formbutton title="View Analysis" />
                            <div className="mt-10">
                                <button className="border border-primary text-primary py-4 px-5 rounded-md w-full">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div></div>
            </div>
        </>
    )
}

type formComponentProps = {
    params: string
    businessTag: string
}
function AdsEditForm({ params, businessTag }: formComponentProps) {
    const [loading, setLoading] = useState(true)
    const [data, setData] = useState<dataProps>({})
    const [searches,] = useSearchParams()
    const search = searches.get('campaign')

    const FetchData = useCallback((async () => {
        setLoading(true)
        try {
            let response;
            if (businessTag === BusinessTags[0]) {
                response = await fetchUrl(`${Apis.towing_service.campaign}${search}/`)
            }
            if (businessTag === BusinessTags[1]) {
                response = await fetchUrl(`${Apis.mechanics.campaign}${search}/`)
            }
            if (businessTag === BusinessTags[2]) {
                response = await fetchUrl(`${Apis.vendor.campaigns}${search}/`)
            }
            return setData(response)
        } catch (error) {
            Swals('Request failed', CatchError(error), 'error')
        } finally {
            setLoading(false)
        }
    }), [businessTag])

    useEffect(() => {
        FetchData()
    }, [FetchData])

    if (loading) return <div>Loading...</div>
    return (
        <div>
            <AdsEditFormComponent params={params} dataValue={data} businessTag={businessTag} FetchData={FetchData} />
        </div>
    )
}


export default AdsEditForm