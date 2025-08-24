import Imaged from '~/utils/Imaged'
import React, { useState } from 'react'
import ServiceComponent from './ServiceComponent'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import Spareparts from './Spareparts'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { Apis, fetchUrl, patchUrl, putUrl } from '~/services/Apis'
import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { Link } from 'react-router'

type valuesProps = {
    service_spare_items: {
        price: string
        quantity: string
        name: string
        description: string
    }[]
    service_address: string
    date_time: string
    car_issue: string
    service_charge: number | string
    vehicle?: string
    transport_fee: number | string
    charges_documents: string[]
    id?: number
}

type componentProps = {
    closeview: () => void
    refetch: () => void
    FetchRequest: () => void
    data: valuesProps
}

type formProps = valuesProps

export default function MechanicAppointmentModal({ closeview, data, refetch, FetchRequest }: componentProps) {
    const [screen, setScreen] = useState(1)
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const { business } = useSelector((state: RootState) => state.data)
    const [loading, setLoading] = useState(false)
    const [totals, setTotals] = useState(0)
    const [forms, setForms] = useState<formProps>({
        "service_spare_items": [
            {
                "price": "",
                "quantity": "",
                "name": "",
                "description": " "
            }
        ],
        "service_address": "",
        "date_time": "",
        "car_issue": "",
        "service_charge": 0,
        "transport_fee": 0,
        "charges_documents": []
    })
    const [image, setImage] = useState({
        img: "",
        file: null
    })

    function CloseAcceptance() {
        refetch()
        return closeview()
    }

    const handleForms = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const vehicleData = useQuery({
        queryKey: ['get-mechanic-appointment-vehicle-info'],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.user_vehicles.call}${data?.vehicle}/`)
            return response
        }
    })
    const vehicle = vehicleData?.data

    function AddServiceSpareParts() {
        const dataValues = {
            "price": "",
            "quantity": "",
            "name": "",
            "description": " "
        }
        setForms({
            ...forms,
            service_spare_items: [...forms.service_spare_items, dataValues]
        })
    }

    const handleSubmission = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!forms.service_charge) return setErrors({ tag: 'service_charge', content: `Service charge is required` })
        if (!forms.transport_fee) return setErrors({ tag: 'transport_fee', content: `Transport fee is required` })
        let calculateTotals = 0

        if (forms.service_spare_items.length > 0) {
            forms.service_spare_items.map(ele => {
                calculateTotals += (parseFloat(ele.price) * parseFloat(ele.quantity))
            })
        }

        calculateTotals += parseFloat(forms.service_charge.toString())
        calculateTotals += parseFloat(forms.transport_fee.toString())

        setTotals(calculateTotals)

        // if (!image.file) return setErrors({ tag: 'charges_documents', content: `Charges document is required` })
        // let serviceError = ""
        // forms.service_spare_items.map(ele => {
        //     if (!ele.name) return serviceError = "Spare part name is required"
        //     if (!ele.price) return serviceError = "Spare part pricing is required"
        //     if (!ele.quantity) return serviceError = "Spare part quantity is required"
        //     return serviceError = ""
        // })
        // if (serviceError) return setErrors({ tag: "service_spare_items", content: serviceError })
        setErrors({ tag: '', content: '' })
        return setScreen(2)
    }

    async function SubmitRequest(e: any) {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append('date_time', data.date_time);
            formData.append('car_issue', data.car_issue);
            formData.append('service_charge', forms.service_charge.toString());
            formData.append('transport_fee', forms.transport_fee.toString());
            // Append array data like this:
            forms.service_spare_items.forEach((type) => formData.append('service_spare_items', type.toString()));
            forms.charges_documents.forEach((number) => formData.append('charges_documents', number));

            await putUrl(`${Apis.mechanics.appointments}/${data.id}/`, formData)
            refetch()
            FetchRequest()
            return setScreen(3)
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div>
                <div className={`flex w-full items-center justify-center ${screen === 1 ? '' : 'hidden'}`}>
                    <div>
                        <div className="flex items-center justify-between">
                            <h1 className='text-[1.1rem] font-bold'>Accept appointment</h1>
                            <div onClick={closeview} className="">
                                <Imaged className='cursor-pointer' src={'/mechuser/x.svg'} width={24} height={24} alt='NSpare' />
                            </div>
                        </div>
                        <hr className='my-5' />

                        <div className="flex flex-col gap-5">
                            <h1 className='font-semibold text-[.9rem]'>Enter Service Charge</h1>
                        </div>
                        <form onSubmit={handleSubmission} className='flex flex-col gap-5 mt-5'>
                            <Forminput isError={errors.tag === 'service_charge' ? errors.content : ''} name="service_charge" value={forms.service_charge} onChange={handleForms} content="How much is the Service Charge?" placeholder={`How much is the Service Charge?`} />
                            <Forminput isError={errors.tag === 'transport_fee' ? errors.content : ''} value={forms.transport_fee} name="transport_fee" onChange={handleForms} content="How much is the Inspection fee?" placeholder={`How much is the Inspection fee?`} />
                            <div className="flex items-center gap-4">
                                <div className="">Spare Parts Purchase:</div>
                                <Imaged
                                    onClick={AddServiceSpareParts}
                                    className='cursor-pointer' src={'/mechuser/plus-square.svg'} width={24} height={24} alt='NSpare' />
                            </div>
                            {forms.service_spare_items.map((item: any, index: any) => (
                                <Spareparts
                                    key={index}
                                    indexItem={index}
                                    forms={forms}
                                    setForms={setForms}
                                />
                            ))}
                            {errors.tag === "service_spare_items" && <div className="text-red-700 text-sm">{errors.content}</div>}

                            <div className="flex items-center justify-between w-full">
                                <div className="w-[45%] h-1 rounded-md bg-[#D0D5DD]"></div>
                                <h4>Or</h4>
                                <div className="w-[45%] h-1 rounded-md bg-[#D0D5DD]"></div>
                            </div>

                            <div className="text-[.9rem]">Service Charge</div>
                            <div className="font-light text-[10px]">Send Detailed INVOICE as DOC, PDF or JPG (max. 800x400px)</div>

                            <HandleImageUploadComponent
                                isError={errors.tag === 'charges_documents' ? errors.content : ''}
                                image={image}
                                setImage={setImage} />
                            <Formbutton title={`Confirm`} />
                        </form>

                    </div>
                </div>
                <div className={`flex w-full items-center justify-center ${screen === 2 ? '' : 'hidden'}`}>
                    <div>
                        <div className="flex items-center justify-between">
                            <FaArrowLeftLong onClick={() => setScreen(1)} className='cursor-pointer' />
                            <h1 className='text-[1.1rem] font-bold'>Confirmation</h1>
                            <div onClick={closeview} className="">
                                <Imaged className='cursor-pointer' src={'/mechuser/x.svg'} width={24} height={24} alt='NSpare' />
                            </div>
                        </div>
                        <hr className='my-5' />
                        <div className="my-10 text-[.7rem]">Please confirm the details of the service charge below. To make changes , please go back.</div>
                        <form className='' onSubmit={SubmitRequest}>
                            <div className="mt-4  bg-[#fcfaff] rounded-sm ">
                                <ServiceComponent title={'Type of service:'} desc={'Car repair'} />
                                <ServiceComponent title={'Car Issue:'} desc={data.car_issue} />
                                <ServiceComponent title={'Car Details:'} desc={`${vehicle?.brand}, ${vehicle?.model} ${vehicle?.year}`} />
                                <ServiceComponent title={'Location:'} desc={data.service_address} />
                                <ServiceComponent title={'Service Charge:'} desc={`${NairaSign}${parseFloat(forms.service_charge.toString())?.toLocaleString()}`} />
                                <ServiceComponent title={'Inspection Fee:'} desc={`${NairaSign}${parseFloat(forms.transport_fee.toString())?.toLocaleString()}`} />
                                <div className="flex w-full  items-center flex-col  text-[#4A1B4A]">
                                    <div className="w-full flex border-b-2 py-5 justify-between  ">
                                        <div className="flex items-center justify-between w-11/12 mx-auto">
                                            <div className="text-[.9rem]">Spare parts</div>
                                            <div>
                                                {forms.service_spare_items.map((ele, i) => (
                                                    <div key={i} className="text-right">
                                                        <span className='font-bold'>{ele.name}</span>
                                                        (<span className=''>{NairaSign}{ele.price?.toLocaleString()}/{ele.quantity})</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div >
                                <ServiceComponent title={'Total Payments:'} desc={`${NairaSign}${totals?.toLocaleString()}`} />
                            </div>
                            <Formbutton loading={loading} title={`Confirm`} />
                        </form>
                    </div>
                </div>
                <div className={`flex w-full items-center justify-center  ${screen === 3 ? '' : 'hidden'}`}>
                    <div>
                        <div className="flex items-center flex-col gap-4">
                            <Imaged className='cursor-pointer' src={'/mechuser/check-circle.svg'} width={90} height={90} alt='NSpare' />
                            <div className="flex flex-col items-center gap-1 w-11/12 mx-auto">
                                <h1>Success</h1>
                                <div className="text-[0.8rem] text-center">You have accepted a car repair service at {data.service_address}</div>
                            </div>

                            {!business?.cac_documennt && <div className="bg-[#FEF3F2] text-red-600 text-center rounded-lg text-[0.8rem] py-3 px-3">
                                <div>You have a maximum of {business?.remaining_requests} bookings on your account.</div>
                                <div> Upgrade by providing your CAC account to access unlimited bookings</div>
                            </div>}

                            <form className="w-full" onSubmit={(e) => { e.preventDefault(), setScreen(1) }} >
                                <Formbutton onClick={CloseAcceptance} title={`View Request`} />
                                <div className="mt-10 mb-3 mx-auto w-fit">
                                    <Link to="/mechuser">Return to dashboard</Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
