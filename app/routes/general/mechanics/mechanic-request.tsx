
import { Apis, clientPostUrl, fetchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { ServiceRequestTimeLines } from '~/utils/pageUtils'
import PinForm from '~/utils/PinForm'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { CiLocationOn } from 'react-icons/ci'
import { FaArrowLeftLong, FaStar } from 'react-icons/fa6'
import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router'
import type { RootState } from '~/lib/store'

export default function RequestPageMechanic() {
    const { slug } = useParams()
    const {profile} = useSelector((state: RootState) => state.data)
    const [modal, setModal] = useState(false);
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [pins, setPins] = useState(['', '', '', ''])
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [views, setViews] = useState(false)
    const [forms, setForms] = useState({
        "review": "",
        "rating": 0,
        "business": ''
    })

    const { data, isLoading, isError } = useQuery({
        queryKey: ['marketplace', 'mechanic_service_request', slug],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.marketplace.mechanic_service_request}/${slug}`)
            const mechs = await fetchUrl(`${Apis.marketplace.mechanics}/${response?.mechanic}`)
            return {
                mechanic: mechs,
                request: response
            }
        }
    })

    const HandleCheckout = async () => {
        const formData = pins.join('')
        if (formData.length < 1) return setErrors({ tag: 'pin', content: 'Wallet pin is required' })
        if (formData.length < 4) return setErrors({ tag: 'pin', content: 'Wallet pin must be at least 4 digits' })
        const submitData = {
            pin: formData
        }
        setLoading(true)
        try {
            if(data?.request?.status === ServiceRequestTimeLines[1].title) {
                await postUrl(`${Apis.marketplace.mechanic_service_request}${slug}/part-checkout/`, submitData)
            }
            if(data?.request?.status === ServiceRequestTimeLines[4].title) {
                await postUrl(`${Apis.marketplace.mechanic_service_request}${slug}/final-checkout/`, submitData)
            }
            return navigate(`/mechanics/${slug}/checkout`)
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    
    async function HandleReviewSubmission(e: React.FormEvent) {
        e.preventDefault()
        if (!forms.review) return setErrors({ tag: 'review', content: 'Tell us more about your review' })
        setErrors({ tag: '', content: '' })
        const formData = {
            review: forms.review,
            rating: forms.rating,
        }
        // return console.log(formData)
        setLoading(true)
        try {
            await postUrl(`${Apis.marketplace.mechanic_service_request}${slug}/review/`, formData)
            Swals('Request Successful', `Thank you for your review.`, 'success')
            setViews(false)
            setForms({
                "review": "",
                "rating": 0,
                "business": ''
            })
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }


    if (isError) return navigate('/mechanics')


    if (isLoading) return (
        <div className='my-20 text-center text-primary'>Loading Data...</div>
    )

    return (
        <div className='w-11/12 mx-auto lg:w-10/12 my-12'>
            <div className="w-full flex items-left gap-5 flex-col">
                <Link to={`/mechanics/${slug}`} className="w-2/4 flex items-center gap-2">
                    <FaArrowLeftLong />
                    <div className='main text-[1rem] font-semibold'>Your service charge</div>
                </Link>
                <h1 className='text-[3rem] font-bold'>{data?.request?.car_issue}</h1>
                <div className="flex flex-wrap items-center gap-2 w-full">
                    <div className="flex items-center flex-wrap gap-2">
                        <div className="bg-[#ecfdf3] flex items-center gap-2 px-2 rounded-full w-fit py-1">
                            <div className="bg-green-500 text-3xl shadow-sm w-2 h-2 rounded-full"></div>
                            <div className="font-light text-xs">{data?.mechanic?.status}</div>
                        </div>
                        <div className="flex items-center mr-2">
                            <CiLocationOn className='text-sm' />
                            <div className='md:text-sm text-xs'>{data?.mechanic?.state}, {data?.mechanic?.address}</div>
                        </div>
                        <div className="text-slate-300 text-xl">|</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center ml-2">
                            {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className="text-orange-400" />)}
                        </div>
                        <div className='md:text-sm text-xs'>(4.6) stars .</div>
                        <div className='md:text-sm text-xs'>10 reviews</div>
                    </div>
                </div>
                <div className="flex items-center flex-wrap gap-2">
                    <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Type of service: <span className='text-[#667085] font-light'>{data?.mechanic?.business_type}</span></h2>
                    <div className="">|</div>
                    <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Mechanic: <span className='text-[#667085] font-light'>{data?.mechanic?.name}</span></h2>
                </div>
                <div className="flex items-center flex-wrap gap-2">
                    <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Your Car: <span className='text-[#667085] font-light'>{data?.request?.vehicle_year} {data?.request?.vehicle_make}, {data?.request?.vehicle_model}</span></h2>
                    <div className="">|</div>
                    <h2 className='md:text-[1.2rem] font-semibold text-[#667085]'>Your Location: <span className='text-[#667085] font-light'>{data?.request?.service_address}</span></h2>
                </div>
            </div>
            <div className="mt-20 w-full">
                <div className="w-full px-3 py-5 shadow-md h-fit">
                    <div className="flex items-left flex-col gap-5">
                        <h1 className='text-[3rem] font-semibold'>{NairaSign}{data?.request?.total_fee?.toLocaleString()}</h1>
                        <div className="flex items-left gap-3 flex-col">
                            <div className="flex gap-2">
                                <Imaged src="/mechanic/icon.svg" width={20} height={100} alt='NSpare' />

                               {data?.request?.status === ServiceRequestTimeLines[1].title ? 
                                <div className="flex items-center gap-1">
                                <h1 className='md:text-[1rem] font-semibold text-[#667085]'>Inspection fee:</h1>
                                <div className='text-[#667085] font-light'>{NairaSign}3,000</div>
                            </div>
                            : <div className="flex items-center gap-1">
                                    <h1 className='md:text-[1rem] font-semibold text-[#667085]'>Service charge:</h1>
                                    <div className='text-[#667085] font-light'>{NairaSign}{data?.request?.service_charge?.toLocaleString()}</div>
                                </div>}
                            </div>
                            <div className="flex gap-2">
                                <Imaged src="/mechanic/icon.svg" width={20} height={100} alt='NSpare' />

                                <div className="flex items-center gap-1">
                                    <h1 className='md:text-[1rem] font-semibold text-[#667085]'>Inspection Fee:</h1>
                                    <div className='text-[#667085] font-light'>{NairaSign}3,000</div>
                                </div>
                            </div>
                            <div className="flex md:items-center items-start gap-2 w-full ">
                                <Imaged src="/mechanic/icon.svg" width={20} height={100} alt='NSpare' />

                                <div className="flex md:items-center gap-1">
                                    <h1 className='md:text-[1rem] font-semibold text-[#667085]'>Spare parts:</h1>
                                    <div className='flex items-center flex-col md:flex-row md:gap-6 gap-3'>
                                        <div className='text-[#667085] font-light'>2 brake pads (₦16,450 - ₦8,225/unit)</div>
                                        <button className='px-3 py-1 text-sm rounded-md bg-[#f9f5ff] main font-semibold'>Buy spare parts yourself?</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                       {data?.request?.status === ServiceRequestTimeLines[1].title && <div className="flex w-full gap-3 h-[2.7rem] items-center">
                            <button onClick={() => window.history.back()} className='w-1/2 h-full border rounded-md'>Cancel</button>
                            <button onClick={() => setModal(prev => !prev)} className='w-1/2 h-full border rounded-md mainbg text-white'>Pay inspection fee</button>
                        </div>}
                       {data?.request?.status === ServiceRequestTimeLines[4].title && <div className="flex w-full gap-3 h-[2.7rem] items-center">
                            <button onClick={() => window.history.back()} className='w-1/2 h-full border rounded-md'>Cancel</button>
                            <button onClick={() => setModal(prev => !prev)} className='w-1/2 h-full border rounded-md mainbg text-white'>Pay service charge</button>
                        </div>}
                        {data?.request?.status === ServiceRequestTimeLines[7].title && <div className="flex w-full gap-3 h-[2.7rem] items-center">
                            <button onClick={() => setViews(true)} className='w-1/2 h-full border rounded-md mainbg text-white'>Leave a review</button>
                            <button onClick={() => navigate('/')} className='w-1/2 h-full border rounded-md'>Explore NSpare</button>
                        </div>}
                    </div>
                </div>
            </div>
            {/* pay inspection */}
            {modal && (
                <ModalLayout closeview={() => setModal(false)}>
                    <div className="flex w-full items-center justify-center  ">
                        <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full max-w-lg mx-auto">
                            <div className="flex items-start gap-3">
                                <Imaged src={'/mechanic/banknote.svg'} width={50} height={100} alt="NSpare" />
                                <div className="">
                                    <div className='text-[1rem] pr-8 font-semibold '>Pay inspection fee</div>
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
            {/* leave a review */}
            {views && (
                <ModalLayout closeview={() => setViews(false)}>
                    <div className="flex w-full items-center flex-wrap justify-center  ">
                        <form onSubmit={HandleReviewSubmission} className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full max-w-lg mx-auto">
                            <div className="mt-5 mb-2 text-lg font-bold">Reviews</div>
                            <div className="flex items-center mb-6 gap-2">
                                <div>
                                    <div className="relative size-14">
                                        <Imaged src={profile?.profile_image}className="rounded-full" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 flex-wrap">
                                    <div>
                                        <div className="flex items-center">
                                            <div className="text-sm font-semibold">{profile?.first_name} {profile?.last_name}</div>
                                            <div className="flex items-center gap-1 ml-3">
                                                {new Array(5).fill(0).map((item, i) => (
                                                    <FaStar key={i} onClick={() => setForms({ ...forms, rating: i + 1 })} className={` text-lg hover:scale-125 transition-all cursor-pointer ${forms.rating >= i + 1 ? 'text-orange-500 scale-125' : 'text-slate-500'}`} />
                                                ))}
                                            </div>
                                        </div>
                                        <div className="text-xs mt-1">{data?.request?.vehicle_year} {data?.request?.vehicle_make}, {data?.request?.vehicle_model}</div>
                                    </div>
                                    <div className="bg-[#EFF8FF] text-xs py-1.5 px-3 rounded-full truncate">Select your rating</div>
                                </div>
                            </div>
                            <Forminput value={forms.review} onChange={e => setForms({ ...forms, review: e.target.value })} isError={errors.tag === 'review' ? errors.content : ''} formtype="textarea" placeholder={'Tell us more about your rating'} height="h-[6rem]" />
                            <div className="mt-6">
                                <Formbutton loading={loading} onClick={HandleCheckout} title="Submit" className={"!py-3"} />
                            </div>
                        </form>
                    </div>
                </ModalLayout>
            )}
        </div>
    )
}

