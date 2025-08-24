
import Forminput from '~/utils/Forminput'
import type { phoneProps } from 'global'
import React, { useState } from 'react'
import { PiX } from 'react-icons/pi'

type componentProps = {
    formid: number 
    phones: phoneProps[]
    item: phoneProps 
    setPhones: (values: phoneProps[]) => void 
}

export default function SinglePhone({ formid, phones, item, setPhones }: componentProps) {
    const [form, setForm] = useState({ dailcode: item?.dailcode ?? '+234', number: item?.number ?? '' })

    const setup = (val: {dial_code: string}) => {
        setForm({ ...form, dailcode: val.dial_code })
        const fields = phones.map((ele, i) => {
            if (i === formid) {
                return {
                    ...ele,
                    dailcode: val.dial_code
                }
            }
            return ele
        })
        setPhones(fields)
    }
    // phoneError={error.tag === 'phone1' ? error.content : ''}

    const HandleForms = (e?: any) => {
        const value = e.target.value
        setForm({ ...form, number: value })
        const fields = phones.map((ele, i) => {
            if (i === formid) {
                return {
                    ...ele,
                    number: value
                }
            }
            return ele
        })
        setPhones(fields)

    }
    function RemoveNumber(index: number) {
        const newList = phones.filter((phone, id) => id !== index)
        setPhones(newList)
    }

    return (
        <div className="flex items-center gap-2" >
            <div className="w-full">
                <Forminput value={form.number} name="number" onChange={HandleForms} setup={setup} content={`Business Number ${formid + 1}`} formtype="phone" isError="" />
            </div>
            {formid > 0 && <PiX onClick={() => RemoveNumber(formid)} className='cursor-pointer text-2xl' />}
        </div>
    )
}
