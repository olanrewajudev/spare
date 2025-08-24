

import { Apis, BusinessPageLinks, fetchUrl, patchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, extractDialingCode, Swals } from '~/utils/functions'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import HandleTiming from '~/utils/HandleTiming'
import Nsparecheckbox from '~/utils/Nsparecheckbox'
import React, { useEffect, useState } from 'react'
import { CiCalendar } from 'react-icons/ci'
import { FaArrowLeft } from 'react-icons/fa6'
import { SlClock } from 'react-icons/sl'
import PhonesManagement from './PhonesManagement'
import type { businessFormProps, businessProps, businessTagProps, phoneProps } from 'global'
import { useNavigate } from 'react-router'

export const WeekDays = [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
]

type componentProps = {
    tag: string
    data: businessFormProps
}

export default function BusinessFormSettings({ tag, data }: componentProps) {
    const [days, setDays] = useState(data?.work_days ?? [])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState({ tag: '', content: '' })
    const [forms, setForms] = useState<businessFormProps>({
        "name": data?.name ?? "",
        "description": data?.description ?? "",
        "profile_completed": data?.profile_completed ?? true,
        "work_days": data?.work_days ?? [],
        "open_time": data?.open_time ?? "",
        "close_time": data?.close_time ?? "",
        "phone_numbers": data?.phone_numbers ?? [],
        "state": data?.state ?? "",
        "address": data?.address ?? "",
        "supporting_images": data?.supporting_images ?? [],
        "profile_image": data?.profile_image ?? "",
        "business_type": data?.business_type ?? "",
        "payment_type": data?.payment_type ?? [],
        "nin_number": data?.nin_number ?? '',
        "cac_documennt": data?.cac_documennt ?? '',
        // Add required fields from businessFormProps
        "status": data?.status ?? "",
        "id": data?.id ?? "",
        "cac_document": data?.cac_document ?? "",
        "created_at": data?.created_at ?? "",
    })
    const [btypes, setBtypes] = useState([])
    const [business, setBusiness] = useState(data?.business_type ?? '')
    const [image1, setImage1] = useState({ img: data?.profile_image ?? '', file: '' })
    const [cac, setCac] = useState({ img: data?.cac_documennt ?? '', file: '' })
    const [image2, setImage2] = useState({ img: data?.supporting_images?.[0] ?? '', file: '' })
    const [payments, setPayments] = useState([])
    const [phones, setPhones] = useState<phoneProps[]>([])

    const BusinessTag = BusinessPageLinks.find(ele => ele.tag === tag)


    useEffect(() => {
        (async () => {
            try {
                const PhoneValues: phoneProps[] = []
                data?.phone_numbers?.forEach(ele => {
                    const value = extractDialingCode(ele)
                    PhoneValues.push(value)
                })
                setPhones(PhoneValues)
                const response = await fetchUrl(Apis.mechanics.business_types)
                const response2 = await fetchUrl(Apis.finance.payment_types)
                setForms({ ...forms, payment_type: [`${response2.results[0]?.id}`] })
                setPayments(response2.results)
                setBtypes(response)
            } catch (error) {
                Swals('Request failed', `${CatchError(error)}`, 'error')
            }
        })()
        // eslint-disable-next-line
    }, [])

    function AddNumbers() {
        const newData = { dailcode: '+234', number: '' }
        setPhones([...phones, newData])
    }



    const handleForms = (e?: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleDays = (val: string) => {
        if (val == 'all') {
            return setDays(WeekDays)
        }
        const findItem = days.find(ele => ele === val)
        if (!findItem) {
            setDays([...days, val])
        } else {
            setDays(days.filter(ele => ele !== val))
        }
    }

    const handleDataSubmission = async (e: any) => {
        e.preventDefault()
        if (!forms.name) return setError({ tag: 'name', content: 'Business Name is required' })
        if (!forms.state) return setError({ tag: 'state', content: 'State of residency is required' })
        if (!forms.address) return setError({ tag: 'address', content: 'Business Address is required' })
        if (phones.length < 1) return setError({ tag: 'phone', content: 'Business Contact is required' })
        if (!business) return setError({ tag: 'business_type', content: 'Select one business type' })
        if (days.length < 1) return setError({ tag: 'work_days', content: 'Select one or more working days' })
        setError({ tag: '', content: '' })

        let phoneError = ''
        phones.map((ele, i) => {
            if (!ele.dailcode) return phoneError = `Business contact ${i + 1} dailcode is required`
            if (!ele.number) return phoneError = `Business contact ${i + 1} number is required`
            return phoneError = ''
        })
        if (phoneError) return setError({ tag: 'phone', content: phoneError })
        setError({ tag: '', content: '' })
        const phoneData: string[] = []
        phones.map((ele, i) => {
            phoneData.push(`${ele.dailcode}${ele.number}`)
        })

        const submitData = new FormData();
        submitData.append('business_type', business);
        submitData.append('address', forms.address);
        submitData.append('close_time', forms.close_time);
        submitData.append('description', forms.description);
        // submitData.append('nin_number', forms.nin_number);
        submitData.append('name', forms.name);
        submitData.append('open_time', forms.open_time);
        submitData.append('state', forms.state);
        submitData.append('profile_completed', `${forms.profile_completed}`);
        // Append array data like this:
        forms.payment_type.forEach((type) => submitData.append('payment_type', type));
        phoneData.forEach((number) => submitData.append('phone_numbers', number));
        days.forEach((day) => submitData.append('work_days', day));
        submitData.append(`supporting_images`, image2.file);
        submitData.append('profile_image', image1.file)
        { tag === BusinessPageLinks[1].tag && submitData.append('cac_documennt', cac.file) }
        setLoading(true)
        try {
           if(BusinessTag?.update_business) {
             await patchUrl(BusinessTag.update_business, submitData, "FILE")
            Swals('Request Successful', `Your business profile details has been successfully updated`, 'success')
           }
        } catch (error) {
            Swals('Error', `Error occured: ${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }




    return (
        <div>
            <div className="w-11/12 md:w-[85%] mt-10 mb-20">
                <form onSubmit={handleDataSubmission} className='mt-10'>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                        <Forminput value={forms.name} onChange={handleForms} name="name" isError={error.tag === 'name' ? error.content : ''} content="Business Name" />
                        <Forminput value={forms.state} onChange={handleForms} name="state" isError={error.tag === 'state' ? error.content : ''} content="State of residence" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                        <div className="">
                            <Forminput value={forms.address} onChange={handleForms} name="address" isError={error.tag === 'address' ? error.content : ''} content="Business Address" />
                            <div className="text-purple text-xs -mt-3 mb-3">Enter street number, street name, city and state.</div>
                        </div>
                        <div className="">
                            <PhonesManagement phones={phones} setPhones={setPhones} AddNumbers={AddNumbers} />
                            {error.tag === 'phone' && <div className="text-sm text-red-700">{error.content}</div>}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                        <div className="mt-5 space-y-3">
                            <div className="font-medium">Business Type</div>
                            <div className="text-slate-500">Select your Business Type</div>
                            <Nsparecheckbox active={business} setActive={setBusiness} Options={btypes} />
                            {error.tag === 'business_type' && <div className="text-sm text-red-700">{error.content}</div>}
                        </div>
                        {tag === BusinessPageLinks[1].tag ? <div className="">
                            <div className=" mt-10">CAC file upload</div>
                            <HandleImageUploadComponent image={cac} setImage={setCac} isError={error.tag === 'cac' ? error.content : ''} />
                        </div> : <div></div>}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                        <div className="">
                            <div className="mt-16 mb-10">Working Day/Hours</div>
                            <div className="flex items-center gap-2"> <CiCalendar className='text-primary' /> Weekdays</div>
                            <div className="flex items-center gap-3 mt-5 flex-wrap">
                                <div onClick={() => handleDays('all')} className={`${days.length === WeekDays.length ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`}>All</div>
                                {WeekDays.map((item: any, index: any) => (
                                    <div onClick={() => handleDays(item)} className={`${days.includes(item) ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`} key={index}>{item}</div>
                                ))}
                            </div>
                            {error.tag === 'work_days' && <div className="text-sm text-red-700">{error.content}</div>}
                            <div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-2"> <SlClock className='text-primary' /> Time </div>
                                        <HandleTiming isError={error.tag === 'open_time' ? error.content : ''} forms={forms} setForms={setForms} tag="open_time" />
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="">to</div>
                                        <HandleTiming isError={error.tag === 'close_time' ? error.content : ''} forms={forms} setForms={setForms} tag="close_time" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="">
                                <div className=" mt-10">Profile Image</div>
                                <div className="tex-zinc-300 mb-5">Upload a Business Logo, image or banner</div>
                                <HandleImageUploadComponent image={image1} setImage={setImage1} isError={error.tag === 'image1' ? error.content : ''} />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
                        <div className="">
                            <div className="font-medium mt-7">Business Profile</div>
                            <div className="text-slate-500 text-sm mb-6">This will be displayed in your business profile</div>
                            <Forminput name="description" value={forms.description} isError={error.tag === 'description' ? error.content : ''} onChange={handleForms} formtype='textarea' placeholder="Brief details about your business and the types of spare parts specialisation." />
                        </div>
                        <div className="">
                            <div className="mt-10">Images of business location/services*</div>
                            <div className="text-zinc-500 text-sm mb-5">This will be displayed in your business profile</div>
                            <HandleImageUploadComponent image={image2} setImage={setImage2} isError={error.tag === 'image2' ? error.content : ''} />
                        </div>
                    </div>
                    <div className="mt-10">
                        <Formbutton loading={loading} title="Save changes" />
                    </div>
                </form>
            </div>
        </div>
    )
}
