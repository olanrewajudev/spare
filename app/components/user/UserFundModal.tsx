import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import { Apis, postUrl } from '~/services/Apis'
import PaystackPop from '@paystack/inline-js'
import { SlExclamation } from 'react-icons/sl'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

type componentProps = {
    closeview: () => void 
    walletStatus: string
}

export default function UserFundModal({ closeview, walletStatus }: componentProps) {
const {profile} = useSelector((state: RootState) => state.data)
    const [loading, setLoading] = useState(false)
    const [forms, setForms] = useState({
        amount: '',
        email: profile.email
    })
    const [error, setError] = useState({ tag: '', content: '' })

    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const NextPhase = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!forms.amount) return setError({ tag: 'amount', content: 'Amount to deposit is required' })
        const dataToSend = {
            email: forms.email,
            amount: parseFloat(forms.amount) * 100,
        }
        setLoading(true)
        try {
            const response = await postUrl(Apis.finance.initiate_transaction, dataToSend)
            const popup = new PaystackPop()
            popup.resumeTransaction(response.data.data.access_code)

            // if(result.status === 'success') {
            //     Swals('Request Successful', `Your payment of ${NairaSign}${forms.amount} has been successfully confirmed`, 'success')
            //     closeview()
            // }else {
            //     Swals('Request Failed', `Your payment of ${NairaSign}${forms.amount} was not successful`, 'error')
            //     closeview()
            // }
        } catch (err) {
            return Swals('Request Failed', `${CatchError(err)}`, 'error')
        } finally {
            setLoading(false)
        }
    }


    if (walletStatus?.toLowerCase() === 'inactive') return (
        <ModalLayout closeview={closeview}>
            <div className="max-w-xl mx-auto w-[95vw] bg-white text-primary rounded-xl px-5 py-20">
                <div className="w-fit mx-auto text-5xl">
                    <SlExclamation />
                </div>
                <div className='text-center mt-5'>You need to activate your wallet before you proceed!.</div>
            </div>
        </ModalLayout>
    )
    return (
        <ModalLayout closeview={closeview}>
            <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl px-5">
                <div className="py-5">
                    <Imaged src="/user/ic17.svg" width={60} height={100} />
                    <div className="mt-5 text-xl">Enter amount</div>
                    <div className="text-sm text-slate-500 mb-5">How much do you want to fund your wallet with?</div>
                    <form onSubmit={NextPhase}>
                        <Forminput isError={error.tag === 'amount' ? error.content : ''} name={"amount"} value={forms.amount} onChange={handleForms} label="Enter Amount" placeholder={'Enter Amount'} />
                        <div className="grid grid-cols-2 items-center gap-3 -mt-4">
                            <div className='mt-6'><button onClick={closeview} className="border rounded-lg py-2 px-4 w-full" type='button'>Cancel</button></div>
                            <Formbutton title="Continue" loading={loading} />
                        </div>
                    </form>
                </div>
            </div>
        </ModalLayout>
    )


}
