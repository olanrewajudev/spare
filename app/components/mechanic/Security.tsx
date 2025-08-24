import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { Apis, clientPostUrl } from '~/services/Apis'
import { CatchError, Swals } from '~/utils/functions'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'


const Security = () => {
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

  function handleForms(e: any) {
    setForms({ ...forms, [e.target.name]: e.target.value })
  }

  async function HandleSubmission(e: any) {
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
      <form onSubmit={HandleSubmission} className='mt-5 w-full max-w-4xl'>
        <div className="bg-[#f4f4f4] my-5 w-full h-0.5 rounded-full"></div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Forminput name="new_password" value={forms.new_password} onChange={handleForms} isError={error.tag === 'new_password' ? error.content : ''} formtype="password" content={'New Password'} />
          <Forminput name="confirm_password" value={forms.confirm_password} onChange={handleForms} isError={error.tag === 'confirm_password' ? error.content : ''} formtype="password" content={'Confirm Password'} />
        </div>
        <Formbutton title="Change password" />
      </form>
    </>
  )
}

export default Security