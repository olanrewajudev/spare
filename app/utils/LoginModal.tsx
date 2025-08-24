import React, { useState } from 'react'
import Forminput from './Forminput'
import Formbutton from './Formbutton'
import { Apis, clientPostUrl } from '~/services/Apis'
import { CatchError, CategoryCookie, CookieName, Swals } from './functions'
import Cookies from 'js-cookie'
import { Link } from 'react-router'

type componentProps = {
    closeview: () => void 
    reviewAction: () => void
}

function LoginModal({ closeview, reviewAction }: componentProps) {
    const [forms, setForms] = useState({
        email: '',
        password: '',
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)

    const handleForms = (e: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }


    const handleSubmission = async (e: any) => {
        e.preventDefault()
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' })
        if (!forms.password) return setError({ tag: 'password', content: 'password is required' })
        try {
            setError({ tag: '', content: '' })
            setLoading(true)
            const response = await clientPostUrl(Apis.auth.login, forms)
            Cookies.set(CookieName, response?.access)
            Cookies.set(CategoryCookie, response?.user?.category)
            Swals('Success', 'Login successful', 'success')
            reviewAction()
            return closeview()
        } catch (error) {
            Swals('Error Occured', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmission}>
                <div className="mb-5">Login to your NSpare Account</div>
                <Forminput isError={error.tag === 'email' ? error.content : ''} name="email" value={forms.email} onChange={handleForms} label={'Email'} placeholder={'Enter your email address'} />
                <Forminput isError={error.tag === 'password' ? error.content : ''} name="password" value={forms.password} formtype="password" onChange={handleForms} label={'Password'} placeholder={'***********'} />
                <Formbutton loading={loading} title="Sign in" />
                <div className="flex items-center mt-5 justify-center text-slate-500 gap-2">Don’t have an account? <Link to="/signup" className='text-primary'>Sign up</Link> </div>

            </form>
        </div>
    )
}

export default LoginModal