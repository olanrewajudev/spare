import { Modal } from '@mantine/core'
import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { ServiceRequestTimeLines } from '~/utils/pageUtils'
import PinForm from '~/utils/PinForm'
import React, { useState } from 'react'
import { useDisclosure } from '@mantine/hooks'
import { toast } from 'sonner'
import type { VendorOrderProps } from 'global'

type componentProps = {
    singles: VendorOrderProps
    sendNotify: () => void
}

function OrderCheckoutModal({ singles, sendNotify }: componentProps) {
    const [loading, setLoading] = useState(false)
    const [pins, setPins] = useState(['', '', '', ''])
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [opened, { open, close }] = useDisclosure(false);


    const HandleCheckout = async () => {
        const formData = pins.join('')
        if (formData.length < 1) return setErrors({ tag: 'pin', content: 'Wallet pin is required' })
        if (formData.length < 4) return setErrors({ tag: 'pin', content: 'Wallet pin must be at least 4 digits' })
        const submitData = {
            pin: formData
        }
        setLoading(true)
        try {
            const response = await postUrl(`${Apis.orders.single}${singles?.id}/checkout/`, submitData)
            if (response.status !== 201) return toast.error(response.data?.detail)
            close();
            toast.success(response.data?.detail);
            return sendNotify()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }
    return (
        <div>
            {opened && <Modal opened={opened} onClose={close}>
                <div>
                    <div className="flex items-start gap-3">
                        <Imaged src={'/mechanic/banknote.svg'} width={50} height={100} alt="NSpare" />
                        <div className="">
                            <div className='text-[1rem] pr-8 font-semibold '>Complete Order Payment</div>
                            <div>
                                <div className="flex items-center  gap-2 text-xs">
                                    <input type="checkbox" className='' />
                                    <div>Don't show this again</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 mb-2 text-sm md:text-base">Provide your Transaction Pin</div>
                    <PinForm
                        pins={pins}
                        setPins={setPins}
                    />
                    {errors.tag === 'pin' && <div className="text-red-600">{errors.content}</div>}
                    <div className="grid grid-cols-3 gap-5">
                        <button onClick={close} className="px-4 mt-6 py-1.5 border text-slate-500 rounded-md text-sm">Cancel</button>
                        <div className="col-span-2">
                            <Formbutton loading={loading} onClick={HandleCheckout} title="Confirm" className={"!py-1.5"} />
                        </div>
                    </div>
                </div>
            </Modal>}
            <Formbutton onClick={open} title="Pay now" />
        </div>
    )
}

export default OrderCheckoutModal