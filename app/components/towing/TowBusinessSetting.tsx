import React, { useCallback, useEffect, useState } from 'react'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import HandleTiming from '~/utils/HandleTiming'
import Imaged from '~/utils/Imaged'
import Nsparecheckbox from '~/utils/Nsparecheckbox'
import { CiCalendar } from 'react-icons/ci'
import { SlClock } from 'react-icons/sl'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { Apis, fetchUrl, patchUrl } from '~/services/Apis'
import PhonesManagement from '../general/PhonesManagement'
import { CatchError, extractDialingCode, Swals } from '~/utils/functions'
import type { businessFormProps, phoneProps } from 'global'



const WeekDays = [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
]

const ServiceOfferings = [
     "Car Repair",
     "Car Maintenance",
     "Car Detailing",
     "Car Diagnosis",
]

type formFieldProps = {
        "supporting_images": string
        "name": string
        "description": string
        "profile_completed": false
        "work_days": string[]
        "open_time": string
        "close_time": string
        "phone_numbers": string[]
        "state": string
        "address": string
        "cac_documennt": string
        "nin_number": string
        "profile_image": string
        "business_type": string
}


function TowBusinessSetting() {
    const [days, setDays] = useState<businessFormProps["work_days"]>([])
    const [loading, setLoading] = useState(false)
    const [firstLoad, setFirstLoad] = useState(false)
    const [error, setError] = useState({ tag: '', content: '' })
    const [image1, setImage1] = useState({ img: '', file: '' })
    const [image2, setImage2] = useState({ img: '', file: '' })
    const [offering, setOffering] = useState('')
    const [data, setData] = useState({})
    const [phones, setPhones] = useState<phoneProps[]>([])

    const [forms, setForms] = useState<formFieldProps>({
        "supporting_images": "",
        "name": "",
        "description": "",
        "profile_completed": false,
        "work_days": [
            ""
        ],
        "open_time": "",
        "close_time": "",
        "phone_numbers": [
            ""
        ],
        "state": "",
        "address": "",
        "cac_documennt": "",
        "nin_number": "",
        "profile_image": "",
        "business_type": ""
    })

    function handleForms(e: React.ChangeEvent<HTMLInputElement>) {
        setForms({
            ...forms, [e.target.name]: e.target.value
        })
    }

    const FetchData = useCallback(async () => {
        setLoading(true)
        try {
            const response = await fetchUrl(Apis.towing_service.my_business)
            setData(response)
            setForms(response)
            setImage1({ img: response.profile_image, file: '' })
            setImage2({ img: response.supporting_images[0], file: '' })
            setDays(response.work_days)
            setOffering(response.business_type)
            const PhoneValues: phoneProps[] = []
            response?.phone_numbers?.forEach((ele: string) => {
                const value = extractDialingCode(ele)
                PhoneValues.push(value)
            })
            setPhones(PhoneValues)
        } catch (error) {
            //
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        FetchData()
    }, [FetchData])

    const handleDays = (val: string) => {
        if (val == 'all') {
            return setDays(WeekDays)
        }
        const findItem = days?.find(ele => ele === val)
        if (!findItem) {
            if(days) {
                setDays([...days, val])
            }
        } else {
            setDays(days?.filter(ele => ele !== val))
        }
    }

    function AddNumbers() {
        const newData = { dailcode: '+234', number: '' }
        setPhones([...phones, newData])
    }


    const handleDataSubmission = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!forms.name) return setError({ tag: 'name', content: 'Business Name is required' })
        if (!forms.state) return setError({ tag: 'state', content: 'State of residency is required' })
        if (!forms.address) return setError({ tag: 'address', content: 'Business Address is required' })
        if (forms.address.length >= 25) return setError({ tag: 'address', content: 'Ensure this field has no more than 25 characters.' })
        if (phones.length < 1) return setError({ tag: 'phone', content: 'Business Contact is required' })
        if (!offering) return setError({ tag: 'business_type', content: 'Select one business offering' })
        if (days && days.length < 1) return setError({ tag: 'work_days', content: 'Select one or more working days' })
        setError({ tag: '', content: '' })

        let phoneError = ''
        phones.map((ele, i) => {
            if (!ele.dailcode) return phoneError = `Business contact ${i + 1} dailcode is required`
            if (!ele.number) return phoneError = `Business contact ${i + 1} number is required`
            return phoneError = '';
        })
        if (phoneError) return setError({ tag: 'phone', content: phoneError })
        setError({ tag: '', content: '' })
        const phoneData: string[] = []
        phones.map((ele, i) => {
            phoneData.push(`${ele.dailcode}${ele.number}`)
        })

        const submitData = new FormData();
        submitData.append('address', forms.address);
        submitData.append('close_time', forms.close_time);
        submitData.append('description', forms.description);
        // submitData.append('nin_number', forms.nin_number);
        submitData.append('name', forms.name);
        submitData.append('open_time', forms.open_time);
        submitData.append('state', forms.state);
        submitData.append('profile_completed', forms.profile_completed.toString());
        submitData.append('business_type', offering);
        // Append array data like this:
        phoneData.forEach((number) => submitData.append('phone_numbers', `${number}`));
        days?.forEach((day) => submitData.append('work_days', day));
        submitData.append(`supporting_images`, image2.file);
        submitData.append('profile_image', image1.file)
        setFirstLoad(true)
        try {
            await patchUrl(Apis.towing_service.update_me, submitData)
            Swals('Request Successful', `Your business profile details has been successfully updated`, 'success')
            FetchData()
        } catch (error) {
            Swals('Error', `Error occured: ${CatchError(error)}`, 'error')
        } finally {
            setFirstLoad(false)
        }
    }



    if (loading) return (
        <div className="text-center">Loading...</div>
    )
    return (
        <>
            <form onSubmit={handleDataSubmission} className="">
                <div className="grid grid-cols-1 md:grid-cols-2 border-b mb-3 mt-10 pb-3">
                    <div className="">
                        <div className="text-xl font-medium">Towing service info</div>
                        <div className="text-sm text-slate-500">Update your photo and towing service details here.</div>
                        {error.tag !== '' && <div className="text-sm text-red-700">{error.content}</div>}
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <button className="border border-slate-400 capitalize py-2 mt-6 px-4 rounded-lg">cancel</button>
                        <Formbutton loading={firstLoad} className={'bg-purple !py-2'} title="Save" />
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div className="border-b mb-3 pb-3">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">Towing service name</div>
                            <div className="lg:col-span-3">
                                <Forminput name="name" value={forms.name} isError={error.tag === 'name' ? error.content : ''} onChange={handleForms} placeholder={'Business Name'} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">Towing service address</div>
                            <div className='lg:col-span-3'>
                                <Forminput name="address" value={forms.address} isError={error.tag === 'address' ? error.content : ''} onChange={handleForms} placeholder={'Business Address'} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">Towing service State</div>
                            <div className='lg:col-span-3'>
                                <Forminput name="state" value={forms.state} isError={error.tag === 'state' ? error.content : ''} onChange={handleForms} placeholder={'State of residence'} />
                            </div>
                        </div>
                    </div>
                    <div className="border-b mb-3 pb-3">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">Phone Number</div>
                            <div className='lg:col-span-3'>
                                <PhonesManagement phones={phones} setPhones={setPhones} AddNumbers={AddNumbers} />
                                {error.tag === 'phone' && <div className="text-sm text-red-700">{error.content}</div>}
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5 mt-4">
                            <div className="text-sm lg:col-span-2">Business Description</div>
                            <div className='lg:col-span-3'>
                                <Forminput name="description" formtype="textarea" isError={error.tag === 'description' ? error.content : ''} value={forms.description} onChange={handleForms} placeholder={'Business Description'} />
                            </div>
                        </div>
                    </div>
                    <div className="border-b mb-3 pb-3">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">
                                <div className="">Your Photo</div>
                                <div className="text-slate-500 text-sm">This will be displayed on your profile.</div>
                            </div>
                            <div className='lg:col-span-3 flex gap-2 flex-col md:flex-row'>
                                {/* <div className="size-16 relative">
                                    <Imaged src="/towing/tow1.png"className="object-cover rounded-full" />
                                </div> */}
                                <HandleImageUploadComponent image={image1} setImage={setImage1} isError={error.tag === 'image1' ? error.content : ''} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5 mt-5">
                            <div className="text-sm lg:col-span-2">
                                <div className="">Images of business location/services</div>
                                <div className="text-slate-500 text-sm">This will be displayed in your business profile</div>
                            </div>
                            <div className='lg:col-span-3 flex gap-2 flex-col md:flex-row'>
                                {/* <div className="size-16 hidden md:block"></div> */}
                                <HandleImageUploadComponent image={image2} setImage={setImage2} isError={error.tag === 'image2' ? error.content : ''} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5 mt-5">
                            <div className="text-sm lg:col-span-2">
                                <div className="">Service offering</div>
                                <div className="text-slate-500 text-sm">Select your Business Type ( all or two )</div>
                            </div>
                            <div className='lg:col-span-3'>
                                <Nsparecheckbox Options={ServiceOfferings} active={offering} setActive={setOffering} />
                                {error.tag === 'business_type' && <div className="text-sm text-red-700">{error.content}</div>}
                            </div>
                        </div>
                    </div>
                    <div className="border-b mb-3 pb-3">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">
                                <div className="">Working day/hours</div>
                            </div>
                            <div className='lg:col-span-3'>
                                <div className="flex items-center gap-2"> <CiCalendar className='text-primary' /> Weekdays</div>
                                <div className="flex items-center flex-wrap gap-3 mt-5">
                                    <div onClick={() => handleDays('all')} className={`${days?.length === WeekDays.length ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`}>All</div>
                                    {WeekDays.map((item: any, index: any) => (
                                        <div onClick={() => handleDays(item)} className={`${days?.includes(item) ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`} key={index}>{item}</div>
                                    ))}
                                </div>
                                {error.tag === 'work_days' && <div className="text-sm text-red-700">{error.content}</div>}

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
                    </div>
                </div>
            </form>
        </>
    )
}

export default TowBusinessSetting