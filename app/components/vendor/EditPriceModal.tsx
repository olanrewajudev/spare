
import { Apis, patchUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import { CatchError, NairaSign, Swals } from '~/utils/functions';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import React, { useState } from 'react'
import { FaMinus, FaPlus, FaXmark } from "react-icons/fa6";
import type { InventoryProps } from 'global';


type componentProps = {
    single: InventoryProps 
    refetch: () => void
    slug: string
}


export default function EditPriceModal({ single, refetch, slug }: componentProps) {
    const [form, setForm] = useState(Math.floor(single.price))
    const [errors, setErrors] = useState('')
    const [loading, setLoading] = useState(false)
    const [opened, { open, close }] = useDisclosure(false);


    async function HandleUpdating() {
        if (form === 0) return setErrors('inventory pricing must be greater than 0')
        setErrors('')
        setLoading(true)
        const formData = {
            price: form
        }
        try {
            await patchUrl(`${Apis.vendor.inventory}${slug}/`, formData)
            Swals('Request Successful', `${single.name}'s price updated successfully`, 'success')
            close()
            return refetch()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    function HandleStocks(tag: string) {
        if (tag === 'minus') {
            if (form < 1) return setErrors('inventory price must be greater than 0')
            setForm(prev => prev - 1)
        }
        if (tag === 'plus') {
            if (form > 0 && form < 2) {
                setErrors('')
            }
            setForm(prev => prev + 1)
        }
    }

    return (
        <div>
            <Modal opened={opened} onClose={close} withCloseButton={false} size={"auto"}>
                <div>
                    <div className='flex justify-between text-zinc-700 text-xl items-center pb-2 border-b-2 border-zinc-200'>
                        <div className=' font-bold '>Edit stock</div>
                        <div className="w-fit cursor-pointer" onClick={() => close()}> <FaXmark /> </div>
                    </div>
                    <div className='flex justify-between items-center gap-5 mt-10'>
                        <div
                            onClick={() => HandleStocks('minus')}
                            className='bg-[#f2f4f7] text-zinc-700 rounded-full active:scale-90 transition-all cursor-pointer flex items-center justify-center text-lg w-12 h-12'>
                            <FaMinus />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className='text-4xl font-bold'>{NairaSign}</div>
                            <input type="text" autoFocus={true} value={form} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm(Number(e.target.value))} className='outline-none border-none font-bold text-4xl w-fit max-w-[10rem]' />
                        </div>
                        <div
                            onClick={() => HandleStocks('plus')}
                            className='bg-[#f2f4f7] text-zinc-700 rounded-full active:scale-90 transition-all cursor-pointer flex items-center justify-center text-lg w-12 h-12'>
                            <FaPlus />
                        </div>
                    </div>
                    {errors && <div className="text-red-600 text-sm text-center">{errors}</div>}
                    <Formbutton onClick={HandleUpdating} title="Update Stock" loading={loading} />
                </div>
            </Modal>
            <Formbutton title="Edit price" onClick={open} />
        </div>
    )
}
