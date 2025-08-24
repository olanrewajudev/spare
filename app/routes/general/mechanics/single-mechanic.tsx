
import { towing } from '~/utils/pageUtils'
import React, { Suspense, useState } from 'react'
import { CiLocationOn } from "react-icons/ci";
import { CiHome } from "react-icons/ci";
import { FaStar } from 'react-icons/fa6';
import { FaPhoneAlt } from "react-icons/fa";
import { CiVideoOn } from "react-icons/ci";
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import NspareJourney from '~/components/general/NspareJourney';
import { CiCalendar } from "react-icons/ci";
import Imaged from '~/utils/Imaged';
import { useQuery } from '@tanstack/react-query';
import { Apis, clientFetchUrl, postUrl } from '~/services/Apis';
import Forminput from '~/utils/Forminput';
import { MenuItem } from '@mui/material';
import Formbutton from '~/utils/Formbutton';
import { CatchError, CookieName, MechanicAccountTypes, MechanicRequestLocal, scrollToTop, Swals } from '~/utils/functions';
import UploadMechanicImage from '~/components/general/UploadMechanicImage';
import { LocalizationProvider, StaticDatePicker, StaticTimePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { BsExclamationCircle } from 'react-icons/bs';
import moment from 'moment';
import ChatModals from '~/components/general/ChatModals';
import LoginModal from '~/utils/LoginModal';
import Cookies from 'js-cookie';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { isExpired } from 'react-jwt';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router';


type formProps = {
    date_time: string
    car_details: string
    service_address: string
    vehicle_make: string
    vehicle_model: string
    vehicle_year: string
    vehicle_documents: string[]
    mechanic: string
    service: number
}

type servicesProps = {
    count?: number
    results?: {
        id: number 
        category: string
    }[]
}

export default function SingleMechanicPage() {
    const { slug } = useParams()
    const [search,] = useSearchParams()
    const [loading, setLoading] = useState(false)
    const [services, setServices] = useState<servicesProps>({})
    const [forms, setForms] = useState<formProps>({
        "date_time": "",
        "car_details": search.get('car_details') ?? "",
        "service_address": search.get('service_address') ?? "",
        "vehicle_make": search.get('vehicle_make') ?? "",
        "vehicle_model": search.get('vehicle_model') ?? "",
        "vehicle_year": search.get('vehicle_year') ?? "",
        "vehicle_documents": [],
        "mechanic": slug ?? '',
        "service": parseInt(search.get('service') ?? '')
    })
    const [files, setFiles] = useState([])
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const navigate = useNavigate()
    const [opened, { open, close }] = useDisclosure(false);


    const handleForms = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleSubmission = async () => {
        const token = Cookies.get(CookieName)
        if (!token) return open()
        const exp = isExpired(token)
        if (exp) return open()


        try {
            scrollToTop()
            if (!forms.vehicle_year) return setErrors({ tag: 'vehicle_year', content: 'Select your vehicle manufatured year' })
            if (!forms.vehicle_make) return setErrors({ tag: 'vehicle_make', content: 'provide your vehicle make' })
            if (!forms.vehicle_model) return setErrors({ tag: 'vehicle_model', content: 'provide your vehicle model' })
            if (!forms.service_address) return setErrors({ tag: 'service_address', content: 'Provide your location' })
            if (!forms.car_details) return setErrors({ tag: 'car_details', content: 'Provide more details concerning the issue with your car' })
            if (files.length < 1) return setErrors({ tag: 'vehicle_documents', content: 'Provide one or more images of your vehicle' })
            if (!forms.date_time) return setErrors({ tag: 'date', content: 'Provide a date for your availability' })
            const newFiles: any = []
            files.forEach((file: any) => newFiles.push(file.file))

            if (services.count === 0) return setErrors({ tag: 'services', content: 'Unable to proceed with your request, Services has not been provided by this business owner yet!.' })
            setErrors({ tag: '', content: '' })

            setLoading(true)

            const vehicleInfo = {
                "brand": forms.vehicle_make,
                "model": forms.vehicle_model,
                "year": forms.vehicle_year,
                "front_view": null,
                "left_view": null,
                "right_view": null,
                "back_view": null,
                "engine_view": null,
                "video": null,
                "faulty": true,
            }

            const saveVehicle = await postUrl(`${Apis.user_vehicles.create_or_get}`, vehicleInfo)

            const formData = new FormData()
            formData.append('date_time', forms.date_time)
            formData.append('car_issue', forms.car_details)
            formData.append('service_address', forms.service_address)
            formData.append('service', forms.service.toString())
            formData.append('mechanic', forms.mechanic)
            formData.append('vehicle_id', saveVehicle?.data?.id)
            newFiles.forEach((file: any) => formData.append('vehicle_documents', file))

            const response = await postUrl(Apis.marketplace.mechanic_service_request, formData, "FILE")

            localStorage.removeItem(MechanicRequestLocal)
            return navigate(`/mechanics/${response.data.id}/checkout`)
        } catch (error) {
            console.log(error);
            Swals('Error', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['get-single-mechanic-in market-place'],
        queryFn: async () => {
            const getResponse1 = clientFetchUrl(`${Apis.marketplace.mechanics}${slug}/`)
            const getResponse2 = clientFetchUrl(`${Apis.marketplace.mechanic_services}?mechanic=${slug}`)
            const [response, response2] = await Promise.all([getResponse1, getResponse2])
            if (!search.get('service')) {
                setForms({
                    ...forms,
                    service: response2.results[0]?.id
                })
            }
            setServices(response2)
            console.log(response2, 'response2')
            return response
        }
    })

    const selectActive = (id: number) => {
        setForms({
            ...forms, service: id
        })
    }

    function reviewAction() {
        close()
        handleSubmission()
    }

    if (isLoading) return (
        <div className='my-20 text-center text-primary'>Loading Data...</div>
    )

    if (isError) return (
        <div>{error.toString()}....</div>
    )

    const isVerified = data?.status === MechanicAccountTypes[MechanicAccountTypes.length - 1]?.value ? true : false

    return (
        <div className='w-full mt-10 '>
            <Modal opened={opened} onClose={close}>
                <LoginModal closeview={close} reviewAction={reviewAction} />
            </Modal>
            <div className="w-11/12 mx-auto lg:flex items-start gap-4 pb-6">
                <div className=" lg:w-1/2 mt-5">
                    <div className="flex w-3/4 mr-auto items-center justify-between">
                        <Link to={`/`}><CiHome className='text-xl cursor-pointer' /></Link>
                        <div className="text-xl text-slate-300">/</div>
                        <Link to={`/mechanics`} className='font-semibold'>All Mechanics</Link>
                        <div className="text-xl text-slate-300">/</div>
                        <h1 className='md:text-lg text-md font-bold '>{data?.name}</h1>
                    </div>

                    <div className="mt-3 text-left text-[3rem] font-bold mb-4 relative w-fit inline">{data?.name}  <div className="absolute bottom-0 -right-14"> <img src="/mechuser/vr.svg" /> </div> </div>

                    <div className="flex flex-wrap items-center gap-2 w-full ">

                        <div className="flex items-center justify-between gap-5">
                            <img src={"/mechuser/online.svg"} className='' />
                            <img src={isVerified ? "/mechuser/vm.svg" : "/mechuser/cm.svg"} className='' />
                        </div>
                        <div className="flex items-center mr-2">
                            <CiLocationOn className='text-sm' />
                            <div className='md:text-sm text-xs'>{data?.address}, {data?.state}</div>
                        </div>
                        <div className="text-slate-300 text-xl">|</div>
                        <div className="flex items-center ml-2">
                            {new Array(data?.total_rating).fill(0).map((ele, i) => <FaStar key={i} className={`text-orange-400 `} />)}
                        </div>
                        <div className='md:text-sm text-xs'>({data?.total_rating}) stars .</div>
                        <div className='md:text-sm text-xs'>0 reviews</div>

                    </div>

                    <div className="mt-5 text-md lg:text-md whitespace-pre-wrap">
                        {data?.description}
                    </div>

                    {errors.tag === 'services' && <div className="bg-red-100 flex items-center gap-2 text-red-600 text-xs rounded-lg py-2.5 w-fit font-medium px-2"> <BsExclamationCircle /> {errors.content}</div>}
                    <h1 className='text-xl font-bold my-6'>Our Services</h1>
                    <div className="overflow-x-auto scrollsdown">
                        <div className="flex w-fit items-center border   h-10 justify-center rounded-md">
                            {services?.results?.map((item, i) => (
                                <div onClick={() => selectActive(item.id)} key={i} className={`w-fit px-3 rounded-s-md  py-2 text-sm md:text-[14px] ${forms.service === item.id && 'bg-[#4a1b4a]  text-white'} truncate cursor-pointer `}>{item.category}</div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full px-6 py-6 border rounded-xl mt-3">
                        <div className="">
                            <div className={`w-fit bg-[#ecfdf3] py-2 px-5 text-xs md:text-sm rounded-full`}>
                                <div>{data?.name} is {data?.status} now and ready to attend to your request now, you can drop your request down below. </div>
                            </div>
                            <h1 className='capitalize text-md my-5 text-slate-400'>Your vehicle details</h1>
                            <div className="">Select Vehicle</div>
                            <div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <div className='col-span-2 md:col-span-1'>
                                        <Forminput isError={errors.tag === 'vehicle_year' ? errors.content : ''} name="vehicle_year" formtype='select' value={forms.vehicle_year} onChange={handleForms} content={'Year of manufacture'}>
                                            {new Array(20).fill(0).map((item, index) => (
                                                <MenuItem key={index} value={2024 - index}>{2024 - index}</MenuItem>
                                            ))}
                                        </Forminput>
                                    </div>
                                    <div className='col-span-2 md:col-span-1'>
                                        <Forminput isError={errors.tag === 'vehicle_make' ? errors.content : ''} name="vehicle_make" value={forms.vehicle_make} onChange={handleForms} content={'Vehicle make'} />
                                    </div>
                                    <div className='col-span-2 md:col-span-1'>
                                        <Forminput isError={errors.tag === 'vehicle_model' ? errors.content : ''} name="vehicle_model" value={forms.vehicle_model} onChange={handleForms} content={'Vehicle model'} />
                                    </div>
                                    <div className='col-span-2 md:col-span-1'>
                                        <Forminput isError={errors.tag === 'service_address' ? errors.content : ''} name="service_address" value={forms.service_address} onChange={handleForms} content={'Your precise location'} />
                                    </div>
                                    <div className="col-span-2">
                                        <Forminput isError={errors.tag === 'car_details' ? errors.content : ''} formtype='textarea' value={forms.car_details} name="car_details" content="Expressly state what the issue is here" placeholder="Expressly state what the issue is here" onChange={handleForms} />
                                    </div>
                                    <div className="col-span-2">
                                        <div className="w-full mt-3 text-[#4a1b4a] font-bold">
                                            Attach pictures or videos in regards to the issues faced.
                                        </div>
                                        <UploadMechanicImage files={files} setFiles={setFiles} isError={errors.tag === 'vehicle_documents' ? errors.content : ''} />
                                        <div className="w-full flex  items-center gap-4 my-5">
                                            <button popoverTarget='date-pop' className="flex px-3 py-1.5 rounded-md items-center bg-[#f4ebff] gap-2 text-[#4a1b4a] font-semibold">
                                                <CiCalendar className='text-[1.4rem]' />
                                                <div className='capitalize'>select date</div>
                                            </button>
                                            <div id="date-pop" popover="auto" className='shadow-xl border rounded-lg'>
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <StaticDatePicker
                                                        onChange={val => {
                                                            setForms({ ...forms, date_time: dayjs(val).toISOString() })
                                                        }}
                                                    />
                                                </LocalizationProvider>
                                            </div>
                                        </div>
                                        {forms.date_time && <div className="flex items-center gap-2">
                                            <div className="">{moment(forms.date_time).format('ddd, MMM Do YYYY')}</div>
                                        </div>}
                                        {['date', 'time'].includes(errors.tag) && <div className="text-sm text-red-700">{errors.content}</div>}
                                    </div>
                                    <div className="col-span-2">
                                        <Formbutton loading={loading} onClick={handleSubmission} title="Submit request" />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <h1 className='w-11/12 mx-auto  my-6 text-[#4a1b4a] text-left font-semibold'>Don't want to wait a minute? Contact Mechanic</h1>

                    <div className="w-full border  py-4 px-3 rounded-xl">
                        <div className="w-11/12 mx-auto flex items-center gap-3">
                            <a href={`tel:${data?.phone_numbers[0]}`} className="flex items-center gap-2 bg-[#f4ebff] rounded-full w-fit px-2 py-1.5 text-[#4a1b4a] font-semibold">
                                <FaPhoneAlt className='text-sm' />
                                <div className='text-sm'>Voice call</div>
                            </a>
                            <div className="flex items-center gap-2 bg-[#f4ebff] rounded-full w-fit px-2 py-1.5 text-[#4a1b4a] font-semibold">
                                <CiVideoOn className='text-sm' />
                                <div className='text-sm'>Video call</div>
                            </div>
                            <ChatModals receipient={data?.user?.id} />
                        </div>

                        <div className="flex items-start mt-3 gap-3 flex-col">
                            <div className="flex items-center gap-3">
                                <IoIosCheckmarkCircleOutline className='text-lg text-[#4a1b4a]' />
                                <div className='text-sm text-[#4a1b4a] font-semibold'>Direct access to mechanic</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <IoIosCheckmarkCircleOutline className='text-lg text-[#4a1b4a]' />
                                <div className='text-sm text-[#4a1b4a] font-semibold'>Clear understanding about what's wrong with your car</div>
                            </div>
                            <div className="flex items-center gap-3">
                                <IoIosCheckmarkCircleOutline className='text-lg text-[#4a1b4a]' />
                                <div className='text-sm text-[#4a1b4a] font-semibold'>Easy negotiations of service charge</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className=" lg:w-1/2  mt-3">
                    <div className="w-11/12 mx-auto">
                        <div className="flex w-full flex-col items-center h-[20rem] relative">
                            <Imaged className=' rounded-md h-[30rem] object-cover' src={`${data?.profile_image}`} alt='NSpare' />
                        </div>
                        <div className="scrollsdown mt-3 flex items-center justify-between overflow-x-auto whitespace-nowrap">
                            {data?.supporting_images?.map((ele: string, i: number) => (
                                <div className="flex-shrink-0" key={i}>
                                    <Imaged src={`${ele}`} width={120} height={100} alt="NSpare" className='rounded-md p-2 object-cover' />
                                </div>
                            ))}
                        </div>
                        <div className="py-3 mt-5 border-b-2 flex items-center flex-col justify-left">
                            {towing.map((item, i) => (
                                <div className="w-full py-4 border-t flex items-left flex-col mt-4" key={i}>
                                    <h1 className='text-xl capitalize font-semibold mb-3'>{item.title}</h1>
                                    <div>{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <NspareJourney />
        </div>
    )
}
