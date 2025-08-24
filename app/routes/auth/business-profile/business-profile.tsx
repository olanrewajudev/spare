import Formbutton from "~/utils/Formbutton";
import Forminput from "~/utils/Forminput";
import React, { useState } from "react";
import { LuCalendar, LuClock } from "react-icons/lu";
import { SlCloudUpload } from "react-icons/sl";
import { Link } from "react-router";

const Businesstype = [
    "both",
    "auto parts store",
    "individual seller",
]

const Weekdays = [
    "all",
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
]

const PaymentMethod = [
    "all",
    "card",
    "transfer/ussd",
    "NSpare wallet account",
]

const DeliveryOptions = [
    "all",
    "same day delivery",
    "express delivery",
]



export default function BusinessProfile() {
    const [screen, setScreen] = useState(1)
    const [query, setQuery] = useState('both')
    const [selectedDays, setSelectedDays] = useState([
        "all"
    ])
    const [query2, setQuery2] = useState('all')
    const [query3, setQuery3] = useState('all')
    const [forms, setForms] = useState({
        "name": "string",
        "description": "string",
        "profile_completed": true,
        "work_days": [
          "string"
        ],
        "phone_numbers": [
          "string"
        ],
        "state": "string",
        "address": "string",
        "supporting_images": [
          "string"
        ],
        "business_profile": "string",
        "delivery_options": "string",
        "profile_image": "string",
        "user": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        "payment_type": [
          "3fa85f64-5717-4562-b3fc-2c963f66afa6"
        ]
      })

    const NextPhase = (e: { preventDefault: () => void; }) => {
        e.preventDefault()
        setScreen(prev => prev + 1)
    }


    const AddWeekDays = (item: string) => {
        const findDay = selectedDays.find(ele => ele === item)
        if (!findDay) {
            setSelectedDays([...selectedDays, item])
        } else {
            const filterout = selectedDays.filter(ele => ele !== item)
            setSelectedDays(filterout)
        }
    }

    return (
        <div className='w-11/12 max-w-xl mx-auto px-4 my-20'>
            {screen === 1 && <div className='flex flex-col gap-8'>
                <div className='flex flex-col items-center gap-6'>
                    <div className='text-4xl font-semibold text-center'>Create your business profile</div>
                    <div className='text-lg text-center text-[grey] w-4/5'>Start your journey on NSpare as a spare parts vendor</div>
                </div>
                <div>
                    <form className='flex flex-col  ' onSubmit={NextPhase}>
                        <Forminput label={'Business Name'} placeholder={'Business Name'} />
                        <div className='flex flex-col mb-5'>
                            <Forminput label={'Business Address'} placeholder={''} />
                            <div className='text-xs -mt-5 text-purple'>Enter street number, street name, city and state.</div>
                        </div>
                        <Forminput label={'Business number 1'} formtype='phone' />
                        <Forminput label={'Business number 2'} formtype='phone' />
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <div>Business Type</div>
                                <div className="text-xs text-zinc-500">Select your Business Type ( all or two )</div>
                            </div>
                            <div className="flex flex-col gap-3">
                                {Businesstype.map((item, index) => (
                                    <div key={index} className="flex gap-2 items-center" >
                                        <div className={`w-4 h-4 rounded-full cursor-pointer flex items-center justify-center border  ${query === item ? 'border-purple bg-primary-light' : 'border-zinc-500'} `} onClick={() => setQuery(item)} >
                                            {query === item && <div className="w-2 h-2 rounded-full bg-purple"></div>}
                                        </div>
                                        <div className="capitalize text-lg text-zinc-500">{item}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <Formbutton title="Proceed" />
                    </form>
                </div>
            </div>}
            {screen === 2 && <div className='flex flex-col gap-8'>
                <div className='flex flex-col items-center gap-6'>
                    <div className='text-4xl font-semibold text-center'>Create your business profile</div>
                    <div className='text-lg text-center text-[grey] w-4/5'>Start your journey on NSpare as a spare parts vendor</div>
                </div>
                <form className="flex flex-col gap-6 text-zinc-600" onSubmit={NextPhase}>
                    <div className=" font-medium text-zinc-700">Working Day/Hours</div>
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <LuCalendar className="text-primary" />
                                <div>Weekdays</div>
                            </div>
                            <div className="grid md:grid-cols-6 grid-cols-2 gap-5 ">
                                {Weekdays.map((item, index) => (
                                    <div key={index} className={`rounded-lg py-3 px-2 cursor-pointer capitalize  font-medium text-lg flex items-center justify-center  ${selectedDays.includes(item) ? 'bg-primary text-zinc-200' : 'bg-[#f2f4f7] text-zinc-500'} `} onClick={() => AddWeekDays(item)}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid md:grid-cols-4 gap-2">
                            <div className="flex gap-3 items-center grid-cols-1">
                                <LuClock className="text-primary" />
                                <div>Time</div>
                            </div>
                            <div className="flex items-center gap-2 grid-cols-3">
                                <div className="flex ">
                                    <div className=" rounded-l-lg px-4 py-2 uppercase bg-[#ede8ed] text-primary z-20 flex items-center justify-center font-semibold">am</div>
                                    <input type="time" value="00:00" className="border border-[#d6bbfb] px-5 py-2  rounded-r-lg bg-[#ffff] -ml-2 text-lg font-semibold outline-none"></input>
                                </div>
                                <div className="font-medium">to</div>
                                <div className="flex ">
                                    <div className=" rounded-l-lg px-4 py-2 uppercase bg-[#ede8ed] text-primary z-20 flex items-center justify-center font-semibold">pm</div>
                                    <input type="time" value="00:00" className="border border-[#d6bbfb] px-5 py-2  rounded-r-lg bg-[#ffff] -ml-2 text-lg font-semibold outline-none"></input>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3  text-zinc-500">
                        <div className=" font-medium text-zinc-700">Business Profile</div>
                        <div className="text-xs">This will be displayed in your business profile</div>
                        <Forminput  className='input !h-60'  formtype='textarea' placeholder='Brief details about your business and the types of spare parts specialisation.'/>
                        <div className="-mt-8" >
                            <Formbutton title='Proceed' />
                        </div>
                    </div>
                </form>
            </div>
            }
            {screen === 3 && <div className='flex flex-col gap-8'>
                <div className='flex flex-col items-center gap-6'>
                    <div className='text-4xl font-semibold text-center'>Create your business profile</div>
                    <div className='text-lg text-center text-[grey] w-4/5'>Start your journey on NSpare as a spare parts vendor</div>
                </div>
                <form className="flex flex-col gap-6 text-zinc-600">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <div className="text-xl font-semibold capitalize">profile image</div>
                            <div className="text-sm">Upload a Business Logo, image or banner</div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <div className="capitalize">profile image*</div>
                            <div className="border rounded-lg h-32 flex flex-col items-center justify-center gap-2 w-full">
                                <div className="bg-slate-200/60 rounded-full w-fit h-fit p-2"> <SlCloudUpload /> </div>
                                <div className="text-sm text-slate-400"> <span className="text-purple font-medium">Click to upload</span> or drag and drop </div>
                                <div className="text-xs text-slate-400">SVG, PNG, JPG or GIF (max. 800x400px)</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <div className="text-xl font-semibold capitalize">accepted payment method</div>
                            <div className="text-sm">Select All or three options</div>
                        </div>
                        <div className="flex flex-col gap-3">
                            {PaymentMethod.map((item, index) => (
                                <div key={index} className="flex gap-4 items-center" >
                                    <div className={`w-4 h-4 rounded-full cursor-pointer flex items-center justify-center border  ${query2 === item ? 'border-purple bg-primary-light' : 'border-zinc-500'} `} onClick={() => setQuery2(item)} >
                                        {query2 === item && <div className="w-2 h-2 rounded-full bg-purple"></div>}
                                    </div>
                                    <div className="capitalize text-lg text-zinc-500">{item}</div>
                                </div>
                            ))}
                        </div>
                    </div><div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                            <div className="text-xl font-semibold capitalize">delivery options</div>
                            <div className="text-sm">Select All or three options</div>
                        </div>
                        <div className="flex flex-col gap-3">
                            {DeliveryOptions.map((item, index) => (
                                <div key={index} className="flex gap-4 items-center" >
                                    <div className={`w-4 h-4 rounded-full cursor-pointer flex items-center justify-center border  ${query3 === item ? 'border-purple bg-primary-light' : 'border-zinc-500'} `} onClick={() => setQuery3(item)} >
                                        {query3 === item && <div className="w-2 h-2 rounded-full bg-purple"></div>}
                                    </div>
                                    <div className="capitalize text-lg text-zinc-500">{item}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <Link to='/auth_vendor'>
                        <Formbutton title='Proceed' />
                    </Link>
                </form>
            </div>
            }
        </div>
    )
}