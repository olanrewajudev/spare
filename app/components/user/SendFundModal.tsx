import { Apis, fetchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, NairaSign, Swals } from '~/utils/functions'
import ModalLayout from '~/utils/ModalLayout'
import PinForm from '~/utils/PinForm'
import { MenuItem } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import React, { useState } from 'react'
import { IoArrowBack } from 'react-icons/io5'
import { SlExclamation } from 'react-icons/sl'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

type componentProps = {
    closeview: () => void
    refetch: () => void
    walletStatus: string
}

type customerProps = {
    status: boolean 
    data: {
        id?: number
    }
}

type tagProps = {
    title: string 
    content: string
}

export default function SendFundModal({ closeview, refetch, walletStatus }: componentProps) {
    const [screen, setScreen] = useState(1)
    const [pins, setPins] = useState(['', '', '', '']);
    const [saved, setSaved] = useState(false)
    const [forms, setForms] = useState({
        amount: '',
        info: '',
        narration: ''
    })
    const limits = 1000000
    const [customer, setCustomer] = useState<customerProps>({
        data: {},
        status: false
    })
    const [users, setUsers] = useState([])
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [wallet, setWallet] = useState("")
    const [loading, setLoading] = useState(false)
    const [tag, setTag] = useState<tagProps[]>([])
const {profile} = useSelector((state: RootState) => state.data)
    
    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    function HandleWalletBeneficiary(e: any) {
        if (e.target.value) {
            setWallet(e.target.value)
            setForms({ ...forms, info: e.target.value })
        } else {
            setWallet("")
            setForms({ ...forms, info: "" })
        }
    }

    const NextPhase = async () => {
        if (!forms.amount) return setErrors({ tag: 'amount', content: 'Amount to transfer is required' })
        if (forms.amount > limits.toString()) return setErrors({ tag: 'amount', content: `Amount to transfer must not exceed ${NairaSign}${limits.toLocaleString()}` })
        if (!forms.info) return setErrors({ tag: 'info', content: 'Receipient info is required' })
        if (!forms.narration) return setErrors({ tag: 'narration', content: 'Narration field is required' })
        setErrors({ tag: '', content: '' })
        setLoading(true)
        try {
            const response = await fetchUrl(`${Apis.user_profile.single}?search=${forms.info}`)
            if (response.count === 0) {
                return Swals('Request failed', 'No Account found', 'info')
            } else {
                const result = response.results[0]
                setCustomer({
                    data: result,
                    status: true
                })
                const sendTag = [
                    {
                        title: 'amount',
                        content: `${NairaSign}${forms.amount?.toLocaleString()}`
                    },
                    {
                        title: 'sender Name',
                        content: `${profile.first_name} ${profile.last_name}`
                    },
                    {
                        title: 'Recipient Name',
                        content: `${result.first_name} ${result.last_name}`
                    },
                    {
                        title: 'narration',
                        content: forms.narration
                    },
                ]
                const findUser = users.find((ele: {wallet_holder: string}) => ele.wallet_holder === forms.info)
                if (findUser) {
                    setSaved(true)
                } else {
                    setSaved(false)
                }
                setTag(sendTag)
            }
        } catch (error) {
            Swals('Request failed', `${CatchError(error) ?? 'No Account found'}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    async function handleSavingBeneficiary() {
        try {
            if (!saved) {
                setSaved(true)
                await postUrl(`${Apis.finance.add_beneficiary}/${customer.data.id}/`, {})
            } else {
                setSaved(false)
                await postUrl(`${Apis.finance.remove_beneficiary}/${customer.data.id}/`, {})
            }
            bens.refetch()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        }
    }

    async function TransferFundsAction(e: any) {
        e.preventDefault()
        const getPins = pins.join('')
        if (getPins.length < 4) return setErrors({ tag: 'pin', content: 'Pin is required' })
        setErrors({ tag: '', content: '' })
        setLoading(true)
        try {
            await postUrl(`${Apis.finance.transfer}/${customer.data.id}/`, { amount: forms.amount, pin: getPins })
            Swals('Transfer Successful', 'Funds have been successfully transferred', 'success')
            refetch()
            closeview()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    const bens = useQuery({
        queryKey: ['auth-user-wallet-page-beneficiaries'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.finance.beneficiaries)
            setUsers(response)
            return response
        }
    })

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
                {screen === 1 && <div className="py-5">
                    <div className="w-fit cursor-pointer text-2xl" onClick={() => setScreen(1)}> <IoArrowBack /> </div>
                    <div className="my-5 text-xl">Send fund</div>
                    <div>
                        <Forminput isError={errors.tag === 'amount' ? errors.content : ''} value={forms.amount} onChange={handleForms} name="amount" content="Enter Amount (₦)" placeholder={'How much do you need to transfer?'} />
                        <div className="text-xs text-slate-400 -mt-1 mb-5">Maximum Amount: {NairaSign}{limits?.toLocaleString()} </div>
                        <Forminput isError="" name="wallet" value={wallet} onChange={HandleWalletBeneficiary} formtype='select' content="Saved recipient" placeholder={'Choose a recipient to credit'}>
                            {bens?.data?.map((ele: {wallet_holder: string}, index: number) => (
                                <MenuItem key={index} value={ele.wallet_holder}>{ele.wallet_holder}</MenuItem>
                            ))}
                        </Forminput>
                        {!wallet && <Forminput isError={errors.tag === 'info' ? errors.content : ''} value={forms.info} onChange={handleForms} name="info" content="Receipient Info" placeholder={`Type recipient's Info`} />}
                        <Forminput isError={errors.tag === 'narration' ? errors.content : ''} value={forms.narration} onChange={handleForms} name="narration" content="Narration" placeholder={`write a brief description for your transfer`} />
                        {!customer.status ? <div className="">
                            <Formbutton onClick={NextPhase} loading={loading} title="Confirm" />
                        </div> :
                            <div className="grid grid-cols-2 gap-5">
                                <Formbutton className="bg-slate-400" type="button" onClick={() => setCustomer({ ...customer, status: false })} title="Back" />
                                <Formbutton type="button" onClick={() => setScreen(prev => prev + 1)} title="Continue" />
                            </div>}
                    </div>
                </div>}
                {screen === 2 && <div className="py-5">
                    <div className="w-fit cursor-pointer text-2xl" onClick={() => { setScreen(prev => prev - 1); setCustomer({ ...customer, status: false }) }}> <IoArrowBack /> </div>
                    <div className="mt-5 text-xl">Confirmation</div>
                    <div className="text-xs text-slate-500 mb-5">Please confirm the details of the transaction below. To make changes, please go back.</div>
                    <div className="bg-primary-light rounded-xl">
                        {tag.map((item: any, index: any) => (
                            <div key={index} className='grid grid-cols-2 gap-5 border-b last:border-none p-4'>
                                <div className="capitalize">{item.title}</div>
                                <div className="text-right font-semibold">{item.content}</div>
                            </div>
                        ))}
                        <div className='grid grid-cols-2 gap-5 border-b last:border-none p-4'>
                            <div className="">Save as beneficiary</div>
                            <div className="w-fit ml-auto">
                                <div className="relative w-12 h-3 rounded-full bg-slate-300">
                                    <div
                                        onClick={handleSavingBeneficiary}
                                        className={`absolute -top-1 size-5 rounded-full transition-all cursor-pointer ${saved ? 'bg-primary right-0' : 'bg-slate-500 left-0'}`}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={TransferFundsAction}>
                        <div className="mt-5 text-xl">Enter PIN</div>
                        <div className="text-xs text-slate-500 mb-5">Enter your 4 digit PIN to complete this transaction</div>
                        <PinForm
                            pins={pins}
                            setPins={setPins}
                        />
                        {errors.tag === 'pin' && <div className="text-red-600">{errors.content}</div>}
                        <Formbutton loading={loading} title="Proceed" />
                    </form>
                </div>}
            </div>
        </ModalLayout>
    )
}
