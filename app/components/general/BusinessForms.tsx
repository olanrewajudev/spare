

import { Apis, BusinessPageLinks, fetchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, scrollToTop, Swals } from '~/utils/functions'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import React, { useEffect, useState } from 'react'
import PhonesManagement from './PhonesManagement'
import { useSelector } from 'react-redux'
import type { businessTagProps, profileProps } from 'global'
import { useNavigate } from 'react-router'
import type { RootState } from '~/lib/store'

type componentProps = {
    profile: profileProps
    BusinessTag: businessTagProps
}

type businessFormProps = {
    "name": string
    "description": string
    "profile_completed": boolean
    "work_days": string[]
    "open_time": string
    "close_time": string
    "phone_numbers": string[]
    "state": string
    "address": string
    "supporting_images": string[]
    "profile_image": string
    "business_type": string
    "payment_type": string[]
    "nin_number": string
    "cac_documennt": string
}

function HandleMechanicBusinessForm({ BusinessTag, profile }: componentProps) {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState({ tag: '', content: '' })
    const [forms, setForms] = useState<businessFormProps>({
        "name": "",
        "description": "",
        "profile_completed": true,
        "work_days": [],
        "open_time": "",
        "close_time": "",
        "phone_numbers": [],
        "state": "",
        "address": "",
        "supporting_images": [],
        "profile_image": "",
        "business_type": "",
        "payment_type": [],
        "nin_number": '',
        "cac_documennt": '',
    })
    const [cac, setCac] = useState({ img: '', file: '' })
    const [drivers, setDrivers] = useState({ img: '', file: '' })
    const [training, setTraining] = useState({ img: '', file: '' })
    const [phones, setPhones] = useState([
        { dailcode: '+234', number: '' }
    ])
    function AddNumbers() {
        const newData = { dailcode: '+234', number: '' }
        setPhones([...phones, newData])
    }

    const handleForms = (e?: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }


    const handleScreen1Validation = async (e: any) => {
        e.preventDefault()
        scrollToTop()
        if (!forms.name) return setError({ tag: 'name', content: 'Business Name is required' })
        if (!forms.address) return setError({ tag: 'address', content: 'Workshop Address is required' })
        if (!forms.state) return setError({ tag: 'state', content: 'Provide the state you are operating from' })
        if (phones.length < 1) return setError({ tag: 'phone', content: 'Business Contact is required' })
        let phoneError = ''
        phones.map((ele, i) => {
            if (!ele.dailcode) return phoneError = `Business contact ${i + 1} dailcode is required`
            if (!ele.number) return phoneError = `Business contact ${i + 1} number is required`
            return phoneError = ''
        })
        if (phoneError) return setError({ tag: 'phone', content: phoneError })
        if (!forms.nin_number) return setError({ tag: 'nin', content: 'NIN number is required' })

        if (!drivers.file) return setError({ tag: 'drivers', content: 'Driver\'s license document is required' })
        setError({ tag: '', content: '' })
        const phoneData: string[] = []
        phones.map((ele, i) => {
            phoneData.push(`${ele.dailcode}${ele.number}`)
        })
        setForms({
            ...forms,
            phone_numbers: phoneData,
        })
        setLoading(true)
        const submitData = new FormData();
        submitData.append('name', forms.name);
        submitData.append('address', forms.address);
        submitData.append('state', forms.state);
        phoneData.forEach((number) => submitData.append('phone_numbers', number));
        submitData.append('nin_number', forms.nin_number);
        submitData.append('profile_completed', `${forms.profile_completed}`);
        if (cac?.file) { submitData.append('cac_documennt', cac.file) }
        submitData.append('driver_license', drivers.file)
        if (training?.file) { submitData.append('training_cert', training.file) }
        submitData.append('business_type', "All")
        submitData.append('user', `${profile?.id}`)

        setLoading(true)
        try {
            await postUrl(BusinessTag.create, submitData, 'FILE')
            Swals('Request Submitted', `Your business profile setup has been successfully submitted, awaiting approval`, 'success')
            return navigate(BusinessTag.url)
        } catch (error) {
            Swals('Error', `Error occured: ${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="w-11/12 max-w-xl mx-auto mt-10 mb-20">
                <div className="font-bold text-center text-3xl mb-2">Create your business profile</div>
                <div className="font-light text-lg text-center mb-10">Start your journey on NSpare as {BusinessTag.title}</div>
                <form onSubmit={handleScreen1Validation}>
                    <Forminput value={forms.name} onChange={handleForms} name="name" isError={error.tag === 'name' ? error.content : ''} content="Business Name" />
                    <div className="">
                        <Forminput value={forms.address} onChange={handleForms} name="address" isError={error.tag === 'address' ? error.content : ''} content="Workshop Address" />
                        <div className="text-purple text-xs -mt-3 mb-3">Enter street number, street name, city and state.</div>
                    </div>
                    <Forminput value={forms.state} onChange={handleForms} name="state" isError={error.tag === 'state' ? error.content : ''} content="State you reside in" />
                    <PhonesManagement phones={phones} setPhones={setPhones} AddNumbers={AddNumbers} />
                    {error.tag === 'phone' && <div className="text-sm text-red-700">{error.content}</div>}
                    <Forminput value={forms.nin_number} onChange={handleForms} name="nin_number" isError={error.tag === 'nin' ? error.content : ''} content="NIN" />
                    <div className="mb-3">
                        <div className="mt-10">Upload Driver's License</div>
                        <HandleImageUploadComponent image={drivers} setImage={setDrivers} isError={error.tag === 'drivers' ? error.content : ''} />
                    </div>
                    <div className="mb-3">
                        <div className="mt-10">Upload CAC Document</div>
                        <HandleImageUploadComponent image={cac} setImage={setCac} isError={error.tag === 'cac' ? error.content : ''} />
                    </div>
                    <div className="mb-3">
                        <div className="mt-10">Upload Training Cerification Document</div>
                        <HandleImageUploadComponent image={training} setImage={setTraining} isError={error.tag === 'training' ? error.content : ''} />
                    </div>
                    <div className="">
                        <Formbutton title="Proceed" loading={loading} />
                    </div>
                </form>

            </div>
        </>
    );
}


function BusinessForms({ tag }: { tag: string }) {
    const { profile } = useSelector((state: RootState) => state.data)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState({ tag: '', content: '' })
    const [forms, setForms] = useState<businessFormProps>({
        "name": "",
        "description": "",
        "profile_completed": true,
        "work_days": [],
        "open_time": "",
        "close_time": "",
        "phone_numbers": [],
        "state": "",
        "address": "",
        "supporting_images": [],
        "profile_image": "",
        "business_type": "",
        "payment_type": [],
        "nin_number": '',
        "cac_documennt": '',
    })
    const [image1, setImage1] = useState({ img: '', file: '' })
    const [phones, setPhones] = useState([
        { dailcode: '+234', number: '' }
    ])
    const navigate = useNavigate()

    const BusinessTag = BusinessPageLinks.find(ele => ele.tag === tag)

    useEffect(() => {
        (async () => {
            try {
                const response2 = await fetchUrl(Apis.finance.payment_types)
                setForms({ ...forms, payment_type: [`${response2.results[0]?.id}`] })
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

    const handleScreen1Validation = async (e: any) => {
        e.preventDefault()
        if (!forms.name) return setError({ tag: 'name', content: 'Business Name is required' })
        if (!forms.description) return setError({ tag: 'description', content: 'Tell us more about your business' })
        if (!forms.state) return setError({ tag: 'state', content: 'State of residency is required' })
        if (!forms.address) return setError({ tag: 'address', content: 'Business Address is required' })
        if (!forms.nin_number) return setError({ tag: 'nin', content: 'NIN number is required' })
        if (!image1.file) return setError({ tag: 'image1', content: 'Select an Image to upload' })
        if (phones.length < 1) return setError({ tag: 'phone', content: 'Business Contact is required' })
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
        setForms({
            ...forms,
            phone_numbers: phoneData,
        })
        setLoading(true)
        const submitData = new FormData();
        submitData.append('address', forms.address);
        submitData.append('nin_number', forms.nin_number);
        submitData.append('name', forms.name);
        submitData.append('description', forms.description);
        submitData.append('state', forms.state);
        submitData.append('profile_completed', forms.profile_completed.toString());
        if (!["VENDOR", "LOGISTICS"].includes(tag)) {
            forms.payment_type.forEach((type) => submitData.append('payment_type', type));
        }
        phoneData.forEach((number) => submitData.append('phone_numbers', number));
        submitData.append('cac_documennt', image1.file)
        submitData.append('user', `${profile?.id}`)

        setLoading(true)
        try {
            if (BusinessTag) {
                await postUrl(BusinessTag.create, submitData, "FILE")
                Swals('Request Submitted', `Your business profile setup has been successfully submitted, awaiting approval`, 'success')
                return navigate(BusinessTag.url)
            }
        } catch (error) {
            Swals('Error', `Error occured: ${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    if (tag === BusinessPageLinks[1].tag) {
        if (BusinessTag) {
            return <HandleMechanicBusinessForm BusinessTag={BusinessTag} profile={profile} />
        }
    }

    return (
        <div>
            <div className="w-11/12 max-w-xl mx-auto mt-10 mb-20">
                <div className="font-bold text-center text-3xl mb-2">Create your business profile</div>
                {BusinessTag && <div className="font-light text-lg text-center">Start your journey on NSpare as {BusinessTag.title}</div>}

                <form onSubmit={handleScreen1Validation} className='mt-10'>
                    <Forminput value={forms.name} onChange={handleForms} name="name" isError={error.tag === 'name' ? error.content : ''} content="Business Name" />
                    <Forminput formtype="textarea" value={forms.description} onChange={handleForms} name="description" isError={error.tag === 'description' ? error.content : ''} content="Business Description" />
                    <Forminput value={forms.state} onChange={handleForms} name="state" isError={error.tag === 'state' ? error.content : ''} content="State of residence" />
                    <div className="">
                        <Forminput value={forms.address} onChange={handleForms} name="address" isError={error.tag === 'address' ? error.content : ''} content="Business Address" />
                        <div className="text-purple text-xs -mt-3 mb-3">Enter street number, street name, city and state.</div>
                    </div>
                    <PhonesManagement phones={phones} setPhones={setPhones} AddNumbers={AddNumbers} />
                    {error.tag === 'phone' && <div className="text-sm text-red-700">{error.content}</div>}
                    <div className="">
                        <Forminput value={forms.nin_number} onChange={handleForms} name="nin_number" isError={error.tag === 'nin' ? error.content : ''} content="NIN" />
                    </div>
                    <div className="mt-10">CAC file upload</div>
                    <HandleImageUploadComponent image={image1} setImage={setImage1} isError={error.tag === 'image1' ? error.content : ''} />
                    <div className="mt-12">
                        <Formbutton loading={loading} title="Proceed" type="submit" />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BusinessForms