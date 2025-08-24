import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Apis, clientPostUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, CategoryCookie, CookieName, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import Cookies from 'js-cookie'

export default function ForgotPasswordPage() {
    const navigate = useNavigate()
    const [forms, setForms] = useState({
        email: '',
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)

    const handleForms = (e: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleSubmission = async (e: any) => {
        e.preventDefault()
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' })
        try {
            setError({ tag: '', content: '' })
            setLoading(true)
            const response = await clientPostUrl(Apis.auth.send_otp, forms)
            Swals('Success', response.data?.detail, 'success')
            return navigate(`reset-password?email=${forms.email}`)
        } catch (error) {
            Swals('Error Occured', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-11/12 mx-auto max-w-xl mt-10">
            <div className='w-full h-full flex flex-col gap-3 justify-center'>
                <div className="w-fit mx-auto"><Imaged src="/images/logo.svg" width={130} height={100} alt="NSpare" /></div>
                <div className="font-semibold text-3xl text-center mt-8">Find my Email address</div>
                <div className="text-center font-extralight text-slate-500">Let's assist you get back your account.</div>
                <form className='flex flex-col justify-center gap-3' onSubmit={handleSubmission}>
                    <Forminput isError={error.tag === 'email' ? error.content : ''} name="email" value={forms.email} onChange={handleForms} label={'Email'} placeholder={'Enter your email address'} />

                    <Formbutton loading={loading} title="Find Email" />
                    <div className="flex items-center mt-5 justify-center text-slate-500 gap-2">Don’t have an account? <Link to="/signup" className='text-primary'>Sign up</Link> </div>
                </form>

            </div>
        </div>
    )
}
