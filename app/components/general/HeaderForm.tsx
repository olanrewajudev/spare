
import { Apis, clientFetchUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { AllMechanicOptions, CatchError, LocalStates, Swals } from '~/utils/functions'
import { HeaderTags, HeaderTags2 } from '~/utils/pageUtils'
import { MenuItem } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'


const HeaderButtonTexts = [
    `Fix your vehicle`,
    `Get spare parts`
]

    interface HeaderFormState {
        date_time: string;
        car_details: string;
        service_address: string;
        vehicle_make: string;
        vehicle_model: string;
        vehicle_year: string;
        vehicle_documents: any[];
        mechanic: string;
        service: string;
    }


    interface MechanicService {
        id: string | number;
        category: string;
    }


export default function HeaderForm() {
    const [active, setActive] = useState(1)
    const Activeheader = active === 1 ? HeaderTags : HeaderTags2
    const navigate = useNavigate()
    const [forms, setForms] = useState({
        "date_time": "",
        "car_details": "",
        "service_address": "",
        "vehicle_make": "",
        "vehicle_model": "",
        "vehicle_year": "",
        "vehicle_documents": [],
        "mechanic": "",
        "service": ""
    })
    const [errors, setErrors] = useState({ tag: '', content: '' })

    const handleForms = (e?: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const target =  e?.target as HTMLInputElement & { name?: string; value?: unknown };
        setForms({ ...forms, [target.name as string]: target.value });
    };
    const {data, isLoading} = useQuery({
        queryKey: ['mechanics-header-form'],
        queryFn: async () => {
            const response =await clientFetchUrl(Apis.marketplace.mechanic_services)
            return response
        }
    })


    const handleSubmission = (e: any) => {
        e.preventDefault()
        try {
            if(!forms.vehicle_year) return setErrors({tag: 'vehicle_year', content: 'Select your vehicle year'})
            if(!forms.vehicle_make) return setErrors({tag: 'vehicle_make', content: 'provide your vehicle make'})
            if(!forms.vehicle_model) return setErrors({tag: 'vehicle_model', content: 'provide your vehicle model'})
                if(!forms.car_details) return setErrors({tag: 'car_details', content: 'Provide more details concerning the issue with your car'})
                    if(!forms.service) return setErrors({tag: 'service', content: 'Select a service to connect to'})
                        if(!forms.service_address) return setErrors({tag: 'service_address', content: 'Provide your precise location'})
                setErrors({tag: '', content: ''})
                const dataToSend = {
                    "car_details": forms.car_details,
                    "service_address": forms.service_address,
                    "vehicle_make": forms.vehicle_make,
                    "vehicle_model": forms.vehicle_model,
                    "vehicle_year": forms.vehicle_year,
                    "service": forms.service
    
            }
            return navigate(`/mechanics?car_details=${forms.car_details}&service_address=${forms.service_address}&vehicle_make=${forms.vehicle_make}&vehicle_model=${forms.vehicle_model}&vehicle_year=${forms.vehicle_year}&service=${forms.service}`)
        } catch (error) {
            Swals('Error', `${CatchError(error)}`, 'error')
        }
    }

    if(isLoading) return (
        <div>...</div>
    )

    return (
        <div className='mt-10 w-11/12 mx-auto lg:w-10/12'>
            <div className="flex items-center gap-3 justify-center">
                {HeaderButtonTexts.map((item: any, index: any) => (
                    <div
                        onClick={() => setActive(index + 1)}
                        className={`text-white font-medium py-1 px-4 border-b-4 cursor-pointer ${active === (index + 1) ? 'border-white' : 'border-traNSparent'}`} key={index}>{item}</div>
                ))}
            </div>


            <div className="flex items-center gap-3 mt-5 flex-wrap transition-all justify-center">
                {Activeheader.map((item: any, index: any) => (
                    <div className="bg-white/30 text-white text-xs md:text-sm py-2 px-4 rounded-lg font-medium" key={index}>{item}</div>
                ))}
            </div>

            <div className="bg-white rounded-xl p-6 mt-10">
                <div className="text-lg">Can’t see the issue?this form</div>
                <div className="text-slate-500 my-5">Vehicle details</div>
                <form onSubmit={handleSubmission}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        <div className='col-span-2 md:col-span-1'>
                            <Forminput isError={errors.tag === 'vehicle_year' ? errors.content : ''} name="vehicle_year" formtype='select' value={forms.vehicle_year} onChange={handleForms} content={'Year of manufacture'}>
                                {new Array(20).fill(0).map((item: any, index: any) => (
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
                            <Forminput isError={errors.tag === 'car_details' ? errors.content : ''} name="car_details" value={forms.car_details} onChange={handleForms} content={'Vehicle issue'} />
                        </div>
                        <div className='col-span-2 md:col-span-1'>

                        <Forminput isError={errors.tag === 'service' ? errors.content : ''} name="service" formtype='select' value={forms.service} onChange={handleForms} content={'Type of service'}>
                                {data?.results?.map((item: {category: string, id: number}, index: number) => (
                                    <MenuItem key={index} value={item.id}>{item.category}</MenuItem>
                                ))}
                            </Forminput>
                            {/* <Forminput isError={errors.tag === 'service' ? errors.content : ''} name="service" value={forms.service} onChange={handleForms} content={'Type of service'} /> */}
                        </div>
                        <div className='col-span-2 md:col-span-1'>
                            <Forminput isError={errors.tag === 'service_address' ? errors.content : ''} content={'Your location'} formtype="select" onChange={handleForms} value={forms.service_address} name="service_address">
                                {LocalStates.map((item: any, index: any) => (
                                    <MenuItem key={index} value={item.name}>{item.name}</MenuItem>
                                ))}
                            </Forminput>
                        </div>
                        <div className="col-span-2">
                            <Formbutton title="Find mechanic" />
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}
