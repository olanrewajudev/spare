import React, { Suspense, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Apis, clientPostUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, CategoryCookie, CookieName, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import Cookies from 'js-cookie'

function ResetPasswordComponent({email}: any) {
    const navigate = useNavigate()
    const [forms, setForms] = useState({
        otp: '',
        password: '',
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)

    const handleForms = (e: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleSubmission = async (e: any) => {
        e.preventDefault()
        if (!forms.otp) return setError({ tag: 'otp', content: 'OTP address is required' })
        if (!forms.password) return setError({ tag: 'password', content: 'password is required' })
        try {
            setError({ tag: '', content: '' })
            setLoading(true)
            const formData = {
                otp: forms.otp,
                new_password: forms.password,
                email
            }
            const response = await clientPostUrl(Apis.auth.password_reset, formData)
            console.log(response)
            Swals('Success', 'Your account has been successfully recovered', 'success')
            return navigate('/login')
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
                <div className="font-semibold text-3xl text-center mt-8">Reset your account password</div>
                <div className="text-center font-extralight text-slate-500">Kindly enter a new password for your account</div>
                <form className='flex flex-col justify-center gap-3' onSubmit={handleSubmission}>
                    <Forminput isError={error.tag === 'otp' ? error.content : ''} name="otp" value={forms.otp} onChange={handleForms} label={'OTP'} placeholder={'Provide OTP code'} />
                    <Forminput isError={error.tag === 'password' ? error.content : ''} name="password" value={forms.password} formtype="password" onChange={handleForms} label={'Password'} placeholder={'***********'} />
                    
                    <Formbutton loading={loading} title="Reset password" />
                    <div className="flex items-center mt-5 justify-center text-slate-500 gap-2">Don’t have an account? <Link to="/signup" className='text-primary'>Sign up</Link> </div>
                </form>

            </div>
        </div>
    )
}

export default function ResetPasswordPage({ searchParams }: any) {
    const navigate = useNavigate()
    const [active, setActive] = useState(false)

    useEffect(() => {
        (() => {
            if (!searchParams.email) return navigate('forgot-password')
            setActive(true)
        })()
    }, [navigate, searchParams])

    if (active) return <Suspense>
        <ResetPasswordComponent email={searchParams.email} />
    </Suspense>
}
