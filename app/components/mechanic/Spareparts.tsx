import Forminput from '~/utils/Forminput'
import { NairaSign } from '~/utils/functions'
import React, { useState } from 'react'
import { PiX } from 'react-icons/pi'

type componentProps = {
    indexItem: number 
    forms: {
        service_spare_items: {
            price: string
            quantity: string
            name: string
            description: string
        }[]
    } 
    setForms: (values: any) => void
}

export default function Spareparts({indexItem, forms, setForms}: componentProps) {
    const [details, setDetails] = useState({
        "price": "",
        "quantity": "",
        "name": "",
        "description": " "
    })


    function handleForms(e: any) {
        const value = e.target.value
        setDetails({ ...details, [e.target.name]: value })
        const dataValues = forms.service_spare_items.map((ele, i) => {
            if (i === indexItem) {
                return {
                   ...ele,
                    [e.target.name]: value
                }
            }
            return ele
        })
        setForms({
            ...forms,
            service_spare_items: dataValues
        })
    }
    
    function RemoveListing() {
        setForms({
            ...forms,
            service_spare_items: forms.service_spare_items.filter((_, i) => i!== indexItem)
        })
    }

    return (
        <div className="md:flex items-center gap-3 md:gap-4 w-full grid grid-cols-2  ">
            <div className="flex flex-col items-start ">
                <Forminput isError="" name="name" value={details.name} content="Product Name" onChange={handleForms} placeholder={`Product Name`} />
            </div>
            <div className="flex flex-col items-start ">
                <Forminput isError="" name="price" value={details.price} content={`Cost ${NairaSign}`} onChange={handleForms} placeholder={`Spare Part`} />
            </div>
            <div className="flex flex-col items-start ">
                <Forminput isError="" name="quantity" value={details.quantity} content="Quantity" onChange={handleForms} />
            </div>
           {indexItem > 0 && <PiX className='cursor-pointer' onClick={RemoveListing} />}
        </div>

    )
}
