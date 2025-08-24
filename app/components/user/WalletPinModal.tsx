import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, Swals } from '~/utils/functions'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { CiLock, CiUnlock } from 'react-icons/ci'
import PinForm from '~/utils/PinForm'
import { IoArrowBack } from 'react-icons/io5'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

type componentProps = {
    wallet: {
        status: string
    }
    refetch: () => void
    closeview: () => void
}

export default function WalletPinModal(props: componentProps) {
    const { wallet, refetch } = props
const {profile} = useSelector((state: RootState) => state.data)
    const [screen, setScreen] = useState(wallet?.status === "Inactive" ? 1 : 4)
    const [loading, setLoading] = useState(false)
    const [forms, setForms] = useState({
        otp: ''
    })
    const [confirmpins, setConfirmPins] = useState(['', '', '', '']);
    const [newpins, setNewpins] = useState(['', '', '', ''])
    const [error, setError] = useState({ tag: '', content: '' })

    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function RequestActivation() {
        setLoading(true)
        const formData = {
            email: profile?.email
        }
        try {
            await postUrl(Apis.auth.send_otp, formData)
            return setScreen(prev => prev + 1)
        } catch (error) {
            Swals(`Request Failed`, `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    function HandleFirstLevel(e: any) {
        e.preventDefault()
        const formData = newpins.join('')
        if (!forms.otp) return setError({ tag: 'otp', content: 'Verification code is required' })
        if (formData.length < 1) return setError({ tag: 'pin', content: 'Wallet pin is required' })
        if (formData.length < 4) return setError({ tag: 'pin', content: 'Wallet pin must be at least 4 digits' })
        setError({ tag: '', content: '' })
        setConfirmPins(['', '', '', ''])
        return setScreen(prev => prev + 1)
    }

    async function HandleFinalLevel(e: any) {
        e.preventDefault()
        const formData1 = newpins.join('')
        const formData = confirmpins.join('')
        if (formData.length < 1) return setError({ tag: 'pin', content: 'Wallet pin is required' })
        if (formData.length < 4) return setError({ tag: 'pin', content: 'Wallet pin must be at least 4 digits' })
        if (formData !== formData1) return setError({ tag: 'pin', content: 'Wallet pin does not match' })
        setError({ tag: '', content: '' })
        setLoading(true)
        const submitData = {
            pin: confirmpins.join(''),
            otp: forms.otp
        }
        try {
            const response = await postUrl(Apis.finance.activate_wallet, submitData)
            Swals('Request Successful', response.data, 'success')
            refetch()
            return props.closeview
        } catch (error) {
            Swals(`Request Failed`, `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    if (screen === 1) return (
        <ModalLayout closeview={props.closeview}>
            <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl p-5 flex flex-col items-center">
                <div className="w-full">
                    <div className="w-fit cursor-pointer text-2xl" onClick={props.closeview}> <IoArrowBack /> </div>
                </div>
                <div className="w-fit bg-primary-light p-3 rounded-lg text-5xl mb-3"> <CiLock /> </div>
                <div className="">Your Wallet is currently Inactive.</div>
                <div className="grid grid-cols-5 mt-5 gap-10 w-full">
                    <div className='mt-6 col-span-2'><button type="button" onClick={props.closeview} className="border rounded-lg py-4 px-4 w-full text-sm">Cancel</button></div>
                    <div className="col-span-3"><Formbutton onClick={RequestActivation} title="Activate" loading={loading} /></div>
                </div>
            </div>
        </ModalLayout>
    )

    if (screen === 4) return (
        <ModalLayout closeview={props.closeview}>
            <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl p-5 flex flex-col items-center">
                <div className="w-full">
                    <div className="w-fit cursor-pointer text-2xl" onClick={props.closeview}> <IoArrowBack /> </div>
                </div>
                <div className="w-fit bg-primary-light p-3 rounded-lg text-5xl mb-3"> <CiUnlock /> </div>
                <div className="">Your Wallet is currently Active.</div>
                <div className="grid grid-cols-5 mt-5 gap-10 w-full">
                    <div className='mt-6 col-span-2'><button type="button" onClick={props.closeview} className="border rounded-lg py-4 px-4 w-full text-sm">Cancel</button></div>
                    <div className="col-span-3"><Formbutton onClick={RequestActivation} title="Reset" loading={loading} /></div>
                </div>
            </div>
        </ModalLayout>
    )

    if (screen === 2) return (
        <ModalLayout closeview={props.closeview}>
            <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl p-5">
                <div className="w-full">
                    <div className="w-fit cursor-pointer text-2xl" onClick={() => setScreen(prev => prev - 1)}> <IoArrowBack /> </div>
                </div>
                <div className="mt-5 text-xl">Set your wallet pin</div>
                <form onSubmit={HandleFirstLevel} className="w-full text-sm">
                    <Forminput
                        name="otp"
                        value={forms.otp}
                        onChange={handleForms}
                        isError={error.tag === 'otp' ? error.content : ''}
                        content="Verification Code" />
                <div className="text-xs text-slate-500 mb-5 mt-10">Enter your 4 digit pin</div>
                    <PinForm
                        pins={newpins}
                        setPins={setNewpins}
                    />
                    {error.tag === 'pin' && <div className="text-red-600">{error.content}</div>}
                    <div className="text-center text-sm text-slate-400 mt-4">It is your secured pin for wallet transactions</div>
                    <div className="grid grid-cols-2 items-center gap-3">
                        <div className='mt-6'><button className="border rounded-lg py-4 px-4 w-full" type='button'>Cancel</button></div>
                        <Formbutton title="Next" />
                    </div>
                </form>
            </div>
        </ModalLayout>
    )
    if (screen === 3) return (
        <ModalLayout closeview={props.closeview}>
            <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl p-5">
                <div className="w-full">
                    <div className="w-fit cursor-pointer text-2xl" onClick={() => setScreen(prev => prev - 1)}> <IoArrowBack /> </div>
                </div>
                <div className="mt-5 text-xl">Confirm your wallet pin</div>
                <div className="text-xs text-slate-500 mb-5">Enter your 4 digit pin</div>
                <form onSubmit={HandleFinalLevel} className="w-full text-sm">
                   <PinForm
                        pins={confirmpins}
                        setPins={setConfirmPins}
                    />
                    {error.tag === 'pin' && <div className="text-red-600">{error.content}</div>}
                    <div className="text-center text-sm text-slate-400 mt-4">It is your secured pin for wallet transactions</div>
                    <div className="grid grid-cols-2 items-center gap-3">
                        <div className='mt-6'><button className="border rounded-lg py-4 px-4 w-full" type='button'>Cancel</button></div>
                        <Formbutton title="Activate" loading={loading} />
                    </div>
                </form>
            </div>
        </ModalLayout>
    )
}
