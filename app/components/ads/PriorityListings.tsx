

import React, { Fragment, useEffect, useState } from 'react'
import { FaRegCheckCircle } from 'react-icons/fa'
import Plans from './Plans'
import { MenuItem } from '@mui/material'

import { RiVerifiedBadgeLine } from "react-icons/ri";
import { DatePicker } from 'antd'
import moment from 'moment'
import dayjs from 'dayjs'
import { useSelector } from 'react-redux'
import { useQuery } from '@tanstack/react-query'
import type { RootState } from '~/lib/store';
import { Apis, fetchUrl, postUrl } from '~/services/Apis';
import { BusinessTags, CatchError, dateFormat, NairaSign, Swals } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import { Link } from 'react-router';
import ModalLayout from '~/utils/ModalLayout';
import Forminput from '~/utils/Forminput';
import Formbutton from '~/utils/Formbutton';

const DetailsRoad = [
    { id: 1, title: 'Details' },
    { id: 2, title: 'Upload Assets' },
    { id: 3, title: 'Preview & Launch' },
]

const PriorityTags = [
    "Promoted"
]

type componentProps = {
    params: string 
    businessTag: string
}

type currentsubProps = {
    name?: string 
    amount?: string 
    duration_days?: number
    id?: string
}



const PriorityListings = ({ params, businessTag }: componentProps) => {
    const [screen, setScreen] = useState(1)
    const [view, setView] = useState(1)
    const [camps, setCamps] = useState(false)
    const [subs, setSubs] = useState([])
    const [loading, setLoading] = useState(false)
    const { business } = useSelector((state: RootState) => state.data)
    const [servs, setServs] = useState<currentsubProps[]>([])
    const [forms, setForms] = useState({
        start_date: "",
        end_date: "",
        name: '',
        subscription: '',
        category: '',
        tag: '',
        product: '',
        discount_percentage: '',
        image: {
            file: "",
            img: "",
        },
    })
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [currentsub, setCurrentsub] = useState<currentsubProps>({})
    const [currentcat, setCurrentcat] = useState<currentsubProps>({})

    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function HandleImageUpload(e: any) {
        const file = e.target.files[0]
        if (!file) return false
        if (!file.type.startsWith('image/')) return setErrors({ tag: 'image', content: 'Upload a valid image' })
        if (file.size > 2000000) return setErrors({ tag: 'image', content: 'Image must not exceed 2MB' })
        setErrors({ tag: '', content: '' })
        setForms({
            ...forms,
            image: {
                file: file,
                img: URL.createObjectURL(file),
            },
        })
    }


    function SelectSub(item: any) {
        if (item !== forms.subscription) return setForms({ ...forms, subscription: item })
        return setForms({ ...forms, subscription: "" })
    }

    const disabledMindate = (current: any) => {
        return current < moment()
    };

    const disabledMaxdate = (current: any) => {
        return (current) < moment(forms.start_date)
    };

    useEffect(() => {
        (async () => {
            let response2;
            const response = await fetchUrl(Apis.support.subscriptions)
            if (businessTag === BusinessTags[0]) {
                response2 = await fetchUrl(`${Apis.towing_service.services}`)
            }
            if (businessTag === BusinessTags[1]) {
                response2 = await fetchUrl(`${Apis.mechanics.services}`)
            }
            if (businessTag === BusinessTags[2]) {
                response2 = await fetchUrl(`${Apis.vendor.inventory}`)
            }

            setServs(response2.results)
            return setSubs(response.results)
        })()
    }, [business])

    const HandleNextMoves = async () => {
        if (screen === 1) {
            if (!forms.name) return setErrors({ tag: 'name', content: ' Name is required' })
            if (![BusinessTags[2]].includes(businessTag) && !forms.category) return setErrors({ tag: 'category', content: ' Category is required' })
            if ([BusinessTags[2]].includes(businessTag) && !forms.product) return setErrors({ tag: 'product', content: ' Select an inventory to prioritize' })
            if (!forms.tag) return setErrors({ tag: 'tag', content: ' Priority tag is required' })
            if (!forms.subscription) return setErrors({ tag: 'subscription', content: 'Subscription type is required' })
            if (!forms.start_date) return setErrors({ tag: 'start_date', content: 'Start Date is required' })
            if (!forms.end_date) return setErrors({ tag: 'end_date', content: 'End Date is required' })
        }
        if (screen === 2) {
            if (!forms.discount_percentage) return setErrors({ tag: 'discount_percentage', content: 'Discount in percentage is required' })
            if (!forms?.image?.file) return setErrors({ tag: 'image', content: 'Upload a valid image' })
            const curr = subs.find((ele: any) => ele.id === forms.subscription)
            const activeServ = servs.find((ele: any) => ele.id === forms.category)
            setCurrentsub(curr || {})
            setCurrentcat(activeServ || {})
        }
        if (screen === 3) {
            const formdata = new FormData()
            formdata.append('name', forms.name)
            formdata.append('subscription', forms.subscription)
            formdata.append('start_date', `${forms.start_date}`)
            formdata.append('end_date', `${forms.end_date}`)
            formdata.append('discount_percentage', forms.discount_percentage)
            if (forms.image.file) {
                formdata.append('image', forms.image.file)
            }
            formdata.append('tag', forms.tag)
            if ([BusinessTags[2]].includes(businessTag)) {
                formdata.append('product', forms.product)
            }

            try {
                setLoading(true)
                if (businessTag === BusinessTags[0]) {
                    await postUrl(`${Apis.towing_service.priority_listing}`, formdata, "FILE")
                }
                if (businessTag === BusinessTags[1]) {
                    await postUrl(`${Apis.mechanics.priority_listing}${forms.category}/priority-service/`, formdata, "FILE")
                }
                if (businessTag === BusinessTags[2]) {
                    await postUrl(`${Apis.vendor.priority_listing}`, formdata, "FILE")
                }
            } catch (error) {
                return Swals('Request failed', CatchError(error), 'error')
            } finally {
                setLoading(false)
            }
        }
        refetch()
        if (screen > DetailsRoad.length - 1) return setView(3)
        setScreen(prev => prev + 1)
    }

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['mechanic-ads-priority_listing'],
        queryFn: async () => {
            let response;
            if (businessTag === BusinessTags[0]) {
                response = await fetchUrl(`${Apis.towing_service.priority_listing}`)
            }
            if (businessTag === BusinessTags[1]) {
                response = await fetchUrl(`${Apis.mechanics.priority_listing}`)
            }
            if (businessTag === BusinessTags[2]) {
                response = await fetchUrl(`${Apis.vendor.priority_listing}`)
            }

            return response
        },
    })
    if (isLoading) return <div>Loading...</div>
    return (
        <div className='w-full'>
            {data?.count === 0 && <div className="flex items-center justify-center">
                <div className="h-full flex items-center gap-3 flex-col">
                    <Imaged src={`/mechuser/iconcontainer.svg`} width={140} height={140} alt='NSpare' />
                    <div className="main font-bold text-[1.2rem]">No Service Listed Yet!</div>
                    <div className="text-[.8rem] mechcol w-5/6 text-center">Create Service priority and increase
                        sales by 15%.</div>
                    <div onClick={() => setView(2)} className="cursor-pointer flex items-center gap-2 mainbg px-3 py-2 rounded-md">
                        <Imaged src={`/mechuser/fi_plus.svg`} width={14} height={14} alt='NSpare' />
                        <div className="text-white text-[.9rem]"> Add New Listing</div>
                    </div>
                </div>
            </div>}
            {data?.count > 0 && <div className="">
                <div onClick={() => setView(2)} className="cursor-pointer w-fit ml-auto mb-10 flex items-center gap-2 mainbg px-3 py-2 rounded-md">
                    <Imaged src={`/mechuser/fi_plus.svg`} width={14} height={14} alt='NSpare' />
                    <div className="text-white text-[.9rem]">Add New Listing</div>
                </div>

                <Fragment>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {data?.results?.map((item: any, index: any) => (
                            <Fragment key={index}>
                                <div className="bg-slate-100 rounded-lg">
                                    <div className="relative h-48 lg:h-36"> <Imaged className="object-cover rounded-lg" src={item?.image} /> </div>
                                    <div className="p-4">
                                        <div className="grid grid-cols-4 mb-2">
                                            <div className="col-span-3"><div className="font-bold text-lg">{item?.name}</div></div>
                                            <div className="col-span-1">
                                                <div className={`text-xs flex items-center gap-1 w-fit font-semibold py-1.5 px-2 rounded-full ${item?.is_active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-700'}`}>
                                                    <div>
                                                        <div className={`size-2 rounded-full ${item?.is_active ? 'bg-green-500' : 'bg-red-600'}`}></div>
                                                    </div>
                                                    <div className='text-xs'>{item?.is_active ? 'Active' : 'Pending'}</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 flex-row text-xs mb-1">
                                            <Imaged src="/mechuser/calendar.svg" width={18} height={100} />
                                            <div className="">{moment(item?.start_date).format('DD MMM, YYYY')}</div> -
                                            <div className="">{moment(item?.end_date).format('DD MMM, YYYY')}</div>
                                        </div>
                                        <div className="flex items-center gap-2 flex-row text-xs mb-1">
                                            <Imaged src="/mechuser/advertisement.svg" width={18} height={100} />
                                            <div className="uppercase">{item?.service?.name ?? item?.business?.name}</div>
                                        </div>
                                        <div className="w-fit ml-auto mt-2">
                                            <Link to={`?tag=${params}&priority_listing=${item?.id}`} className='bg-primary py-1.5 px-3 rounded-md text-white text-xs'>View Details</Link>
                                        </div>
                                    </div>
                                </div>
                            </Fragment>
                        ))}
                    </div>
                </Fragment>
            </div>}

            {view === 2 && <ModalLayout closeview={() => setView(1)}>
                <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl p-5">
                    <div className="flex items-center justify-between">
                        <h1 className='text-[1.1rem] font-bold'>Add Service Priority</h1>
                        <div onClick={() => setView(1)} className="">
                            <Imaged className='cursor-pointer' src={'/mechuser/x.svg'} width={24} height={24} alt='NSpare' />
                        </div>
                    </div>
                    <hr className='my-5' />
                    <div className="flex items-center flex-row flex-wrap gap-5 justify-evenly w-full mb-5">
                        {DetailsRoad.map((ele, index) => (
                            <div key={index} className={`flex flex-row items-center gap-2 font-medium ${screen === (index + 1) ? '' : screen >= (index + 1) ? 'text-purple' : 'text-slate-400'
                                }`}>
                                <FaRegCheckCircle className=" text-sm" />
                                <h4 className='text-xs truncate'>{ele.title}</h4>
                                {index < (DetailsRoad.length - 1) && <div className="-mt-2 ml-0">..................</div>}
                            </div>
                        ))}
                    </div>

                    {screen === 1 && <form className=''>
                        <div>
                            <Forminput
                                name='name'
                                value={forms.name}
                                onChange={handleForms}
                                isError={errors.tag === 'name' ? errors.content : ''}
                                placeholder={`Enter Priority Listing Name`} content="Service Name" />
                            {![BusinessTags[2]].includes(businessTag) && <Forminput
                                name='category'
                                value={forms.category}
                                onChange={handleForms}
                                isError={errors.tag === 'category' ? errors.content : ''}
                                formtype="select"
                                content="Service Category">
                                {servs.map((item: any, index: any) => (
                                    <MenuItem key={index} value={item.id}>{item.name}</MenuItem>
                                ))}
                            </Forminput>}
                            <Forminput
                                name='tag'
                                value={forms.tag}
                                onChange={handleForms}
                                isError={errors.tag === 'tag' ? errors.content : ''}
                                formtype="select"
                                content="Priority Tag">
                                {PriorityTags.map((item: any, index: any) => (
                                    <MenuItem key={index} value={item}>{item}</MenuItem>
                                ))}
                            </Forminput>
                            {[BusinessTags[2]].includes(businessTag) && <Forminput
                                name='product'
                                value={forms.product}
                                onChange={handleForms}
                                isError={errors.tag === 'product' ? errors.content : ''}
                                formtype="select"
                                content="Inventory">
                                {servs.map((item: any, index: any) => (
                                    <MenuItem key={index} value={item?.id}>{item?.name}</MenuItem>
                                ))}
                            </Forminput>}


                            <div
                                onClick={() => setCamps(!camps)}
                                className={` flex items-start cursor-pointer justify-between mb-5 border-zinc-300 outline-none text-sm w-full rounded-lg  `}>
                                <div className="flex items-start gap-2 flex-col">
                                    <h1 className='font-bold '>Budget Plan Subscription</h1>
                                    <div className="mechcol text-[.8rem]">Select your budget plan here. </div>
                                </div>
                                <Imaged src={'/mechuser/chevron-down.svg'} width={20} height={20} alt='NSpare' />
                            </div>
                            {camps && <div className="flex items-start gap-3 flex-col w-full">
                                {subs.map((item: any, index: any) => (
                                    <Fragment key={index}>
                                        <div
                                            onClick={() => SelectSub(item.id)}
                                            className={`w-full ${forms.subscription === item.id ? 'bg-purple !text-white' : 'bg-slate-50'} main py-4 cursor-pointer hover:scale-105 transition-all px-3 flex items-center justify-between`}>
                                            <div className="flex items-center gap-3">
                                                <RiVerifiedBadgeLine className="text-xl" />
                                                <div className="font-bold text-[.8rem]">{item?.name}</div>
                                            </div>
                                            <div className="text-[.9rem]">{`${NairaSign}${parseFloat(item?.amount)?.toLocaleString()} - ${item?.duration_days} day${item?.duration_days === 1 ? '' : 's'}`}</div>
                                        </div>
                                    </Fragment>
                                ))}
                            </div>}
                            {errors.tag === 'subscription' && <div className="text-xs text-red-600">{errors.content}</div>}
                            <div className="grid grid-cols-2 gap-3 mt-3">
                                <div className="w-full">
                                    <div className="">Start Date</div>
                                    <DatePicker
                                        className={`h-12 p-2 border ${errors.tag === 'start_date' ? '!border-red-600' : '!border-zinc-400/60'} text-xs !w-full`}
                                        placeholder={moment().format('ddd D MMM')}
                                        disabledDate={disabledMindate}
                                        name="start_date"
                                        defaultValue={forms.start_date && dayjs(forms.start_date, dateFormat)}
                                        format={dateFormat}
                                        onChange={(values) => {
                                            const val = values ? moment(values.toDate()).format('YYYY-MM-DD') : ''
                                            setForms({
                                                ...forms,
                                                start_date: val
                                            })
                                        }} />
                                    {errors.tag === 'start_date' && <div className="text-xs text-red-600">{errors.content}</div>}

                                </div>
                                <div className="w-full">
                                    <div className="">End Date</div>
                                    <DatePicker
                                        className={`h-12 p-2 border ${errors.tag === 'end_date' ? '!border-red-600' : '!border-zinc-400/60'} text-xs !w-full`}
                                        placeholder={moment().format('ddd D MMM')}
                                        disabledDate={disabledMaxdate}
                                        name="end_date"
                                        defaultValue={forms.end_date && dayjs(forms.end_date, dateFormat)}
                                        format={dateFormat}
                                        onChange={(values) => {
                                            const val = values ? moment(new Date(values.toDate())).format('YYYY-MM-DD') : ''
                                            setForms({
                                                ...forms,
                                                end_date: val
                                            })
                                        }} />
                                    {errors.tag === 'end_date' && <div className="text-xs text-red-600">{errors.content}</div>}
                                </div>
                            </div>
                        </div>
                    </form>}

                    {screen === 2 && <form className='w-full'>
                        <div>
                            <div className="flex items-start gap-2 flex-col">
                                <div className="text-[1.3rem] font-bold">Ads Details</div>
                            </div>
                            <Forminput
                                name='discount_percentage'
                                value={forms.discount_percentage}
                                onChange={handleForms}
                                isError={errors.tag === 'discount_percentage' ? errors.content : ''}
                                content="Add Discount information" />

                            <div className="flex items-start gap-2 flex-col">
                                <div className="text-md">Upload Assets</div>
                                <div className="text-xs">Use the ad format 1650x558px for your Service listing </div>
                                <div className="">Upload Image</div>
                            </div>

                            <div className="">
                                <div>
                                    <label className='cursor-pointer'>
                                        {forms?.image?.img ?
                                            <div className="relative h-[10rem]">
                                                <Imaged src={forms?.image?.img}className="w-full object-cover rounded-lg h-full" />
                                            </div> :
                                            <div className="flex flex-col border rounded-lg py-5 px-3 mb-2 justify-center h-full gap-2 items-center">
                                                <Imaged src={`/mechuser/featured-icon.svg`} width={50} height={50} alt='NSpare' />
                                                <div className="flex items-center gap-1">
                                                    <label className='font-bold text-[#bfa6f3]' >Click to Upload</label>
                                                    <div className='text-xs'> or drag and drop</div>
                                                </div>
                                                <div className="text-[.6rem]">PNG, JPG or GIF (Recommended resolution 1650x558px)</div>
                                            </div>}
                                        <input type="file" onChange={HandleImageUpload} hidden />
                                    </label>
                                </div>
                            </div>
                            <div className="w-fit ml-auto">
                                <div className="text-[.9rem]">Don’t know how to design? <span className='font-bold'>Contact our team.</span> </div>
                            </div>
                            {errors.tag === 'image' && <div className="text-xs text-red-600">{errors.content}</div>}
                        </div>
                    </form>}

                    {screen === 3 && <form className='w-full'>
                        <div className="flex items-start flex-col gap-6">
                            <div className="flex items-start justify-between  gap-4">
                                <div className="">
                                    <div className="">Service Name</div>
                                    <div className="border py-3 px-4 rounded-lg">{forms.name}</div>
                                </div>
                                {![BusinessTags[2]].includes(businessTag) && <div className="">
                                    <div className="">Service Category</div>
                                    <div className="border py-3 px-4 rounded-lg">{currentcat?.name}</div>
                                </div>}
                                {[BusinessTags[2]].includes(businessTag) && <div className="">
                                    <div className="">Inventory</div>
                                    <div className="border py-3 px-4 rounded-lg">{servs?.find((ele) => ele.id === forms.product)?.name}</div>
                                </div>}
                            </div>
                            <div className="w-full">
                                <div className="">Priority Tag</div>
                                <div className="border py-3 px-4 rounded-lg">{forms.tag}</div>
                            </div>
                            <div className="">Budget Plan</div>
                            <Plans image={`/mechuser/check-verified.svg`} plan={currentsub?.name || ''} price={`${NairaSign}${parseFloat(currentsub?.amount || '')?.toLocaleString()} - ${currentsub?.duration_days} day${currentsub?.duration_days === 1 ? '' : 's'}`} />

                            <div className="grid grid-cols-2 gap-4 w-full">
                                <div className="">
                                    <div className="">Start Date</div>
                                    <div className="border py-3 px-4 rounded-lg">{forms.start_date}</div>
                                </div>
                                <div className="">
                                    <div className="">End Date</div>
                                    <div className="border py-3 px-4 rounded-lg">{forms.end_date}</div>
                                </div>
                            </div>
                            <div className="relative h-[10rem] w-full">
                                <Imaged src={forms?.image?.img || ''}className="w-full object-cover rounded-lg h-full" />
                            </div>

                            <div className="">Ad Discount</div>
                            <div className="border py-3 px-4 rounded-lg w-full">{forms.discount_percentage}</div>
                        </div>
                    </form>}
                    <div className={`grid ${screen === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-5 mt-5`}>
                        {screen > 1 && <div className='mt-5'> <button type='button' onClick={() => setScreen(prev => prev - 1)} className=' w-full py-4 rounded-md border'>Back</button> </div>}
                        <Formbutton loading={loading} onClick={HandleNextMoves} title="Next" />
                    </div>
                </div>
            </ModalLayout>}


            {view === 3 && <ModalLayout closeview={() => {}}>
                <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl p-5">
                    <div className="flex items-center justify-center h-full w-full">
                        <div className="flex flex-col gap-4 items-center">
                            <div className="relative size-20 rounded-full">
                                <Imaged src={`/mechuser/Group.svg`}className="object-cover w-full h-full" />
                            </div>
                            <div className="font-semibold">Service Priority Under Review!</div>
                            <div className="text-sm w-2/3 text-center ">It will be made live once it has been
                                successfully verified by our team.</div>
                            <div className="w-full">
                                <Formbutton title={`Done`} onClick={() => setView(1)} />
                            </div>
                        </div>

                    </div>
                </div>
            </ModalLayout>}
        </div>
    )
}

export default PriorityListings