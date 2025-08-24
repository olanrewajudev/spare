import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import React, { useState, type FormEvent } from 'react'
import ModalLayout from '~/utils/ModalLayout'
import { Apis, clientPostUrl } from '~/services/Apis'
import { CatchError, Swals } from '~/utils/functions'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

function TowPasswordManager() {
const {profile} = useSelector((state: RootState) => state.data)
    const [forms, setForms] = useState({
        "otp": "",
        "email": profile.email,
        "new_password": "",
        "confirm_password": ""
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    const [view, setView] = useState(false)
    const [loadText, setLoadText] = useState({
      text: 'Resend code',
      status: false
    })

    function handleForms(e: React.ChangeEvent<HTMLInputElement>) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function HandleSubmission(e: FormEvent) {
        e.preventDefault()
        if (!forms.new_password) return setError({ tag: 'new_password', content: 'Please enter your new password' })
        if (!forms.confirm_password) return setError({ tag: 'confirm_password', content: 'Confirm your new password' })
        if (forms.confirm_password !== forms.new_password) return setError({ tag: 'confirm_password', content: 'Password(s) mismatched' })
        setError({ tag: '', content: '' })
        try {
            const formData = {
                email: profile.email
            }
            await clientPostUrl(Apis.auth.send_otp, formData)
            return setView(true)
        } catch (error) {
            Swals('Error', CatchError(error), 'error')
        }
    }

    async function HandleVerification(e: any) {
        e.preventDefault()
        if (!forms.otp) return setError({ tag: 'otp', content: 'Please enter the otp send to your mail' })
        setError({ tag: '', content: '' })
        setLoading(true)
        try {
            const formData = {
                "otp": forms.otp,
                "email": forms.email,
                "new_password": forms.new_password,
            }
            await clientPostUrl(Apis.auth.password_reset, formData)
            Swals('Success', 'Your account has been successfully recovered', 'success')
            setForms({
                "otp": "",
                "email": profile.email,
                "new_password": "",
                "confirm_password": ""
            })
        } catch (error) {
            Swals('Error', CatchError(error), 'error')
        } finally {
            setLoading(false)
        }
    }

    async function ResendOTP() {
        setLoadText({
          status: true,
          text: 'Sending OTP....'
        })
        try {
          const formData = {
            email: profile.email
          }
          await clientPostUrl(Apis.auth.send_otp, formData)
          return setView(true)
        } catch (error) {
          Swals('Error', CatchError(error), 'error')
        }finally {
          setLoadText({
            status: false,
            text: 'Resend code'
          })
        }
      }
    return (
        <>
            {view && <ModalLayout closeview={() => setView(false)}>
                <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl px-5">
                    <form onSubmit={HandleVerification} className='py-10'>
                        <div className="mb-5">
                            <div className="font-bold text-xl">Complete Request</div>
                        </div>
                        <Forminput content="Enter OTP Code" isError={error.tag === 'otp' ? error.content : ''} name="otp" value={forms.otp} onChange={handleForms} label={'OTP'} placeholder={'Provide OTP code'} />
                        <div className="my-7">
                            <div className="grid grid-cols-2">
                                <div className=""> Didn't get any code? </div>
                                <div className="w-fit ml-auto">
                                <button className="text-primary font-medium" type="button" disabled={loadText.status ? true : false} onClick={ResendOTP}>{loadText.text}</button>
                                </div>
                            </div>
                        </div>
                        <Formbutton title="Submit" loading={loading} />
                    </form>
                </div>
            </ModalLayout>}
            <form onSubmit={HandleSubmission} className="">
                <div className="grid grid-cols-1 md:grid-cols-2 border-b mb-3 mt-10 pb-3">
                    <div className="">
                        <div className="text-xl font-medium">Password Manager</div>
                        <div className="text-sm text-slate-500">Update your password details here.</div>
                    </div>
                    <div className="flex items-center justify-end gap-4">
                        <button className="border border-slate-400 capitalize py-2 mt-6 px-4 rounded-lg">cancel</button>
                        <Formbutton className={'bg-purple !py-2'} title="Save" />
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div className=" mb-3 pb-3">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">New Password</div>
                            <div className="lg:col-span-3">
                                <Forminput name="new_password" value={forms.new_password} onChange={handleForms} isError={error.tag === 'new_password' ? error.content : ''} formtype="password" placeholder={'New Password'} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 w-11/12 lg:w-4/5">
                            <div className="text-sm lg:col-span-2">Confirm Password</div>
                            <div className='lg:col-span-3'>
                                <Forminput name="confirm_password" value={forms.confirm_password} onChange={handleForms} isError={error.tag === 'confirm_password' ? error.content : ''} formtype="password" placeholder={'Confirm Password'} />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    )
}

export default TowPasswordManager