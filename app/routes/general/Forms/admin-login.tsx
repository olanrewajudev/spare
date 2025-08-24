import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Apis, clientPostUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, CategoryCookie, CookieName, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import Cookies from 'js-cookie'

export default function AdminLogin() {
    const navigate = useNavigate()
    const [forms, setForms] = useState({
        email: '',
        password: '',
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [remember, setRemember] = useState(false)
    const [loading, setLoading] = useState(false)


    const handleForms = (e: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleSubmission = async (e: any) => {
        e.preventDefault()
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' })
        if (!forms.password) return setError({ tag: 'password', content: 'password is required' })
        let response;
        try {
            setError({ tag: '', content: '' })
            setLoading(true)
            response = await clientPostUrl(Apis.auth.login, forms)

            // check for admin
            if (!response?.user?.available_profiles.includes('Admin')) return toast.error("Unauthorized Access, kindly login using the appropriate portal")

            Cookies.set(CookieName, response?.access)
            Cookies.set(CategoryCookie, response?.user?.category)
            Swals('Success', 'Login successful', 'success')

            navigate(`/admin`)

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
                <div className="font-semibold text-3xl text-center mt-8">Log in to your Administrative account</div>
                <div className="text-center font-extralight text-slate-500">Welcome back! Please enter your details.</div>
                <form className='flex flex-col justify-center gap-3' onSubmit={handleSubmission}>
                    <Forminput isError={error.tag === 'email' ? error.content : ''} name="email" value={forms.email} onChange={handleForms} label={'Email'} placeholder={'Enter your email address'} />
                    <Forminput isError={error.tag === 'password' ? error.content : ''} name="password" value={forms.password} formtype="password" onChange={handleForms} label={'Password'} placeholder={'***********'} />
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className={`w-5 h-5 rounded border ${remember ? 'bg-primary' : ''}`}></div>
                            <div className="">Remember for 30 days</div>
                        </div>
                        <div className="text-primary font-medium"> <Link to="/forgot-password">Forgot password</Link> </div>
                    </div>
                    <Formbutton loading={loading} title="Sign in" />
                </form>

            </div>
        </div>
    )
}
