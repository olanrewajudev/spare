import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast } from 'sonner'
import { Apis, BusinessPageLinks, clientPostUrl, fetchUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, CategoryCookie, CookieName, LoginPageLinks, MechanicRequestLocal, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import Cookies from 'js-cookie'

type responseProps = {
    user: {
        category: string
        available_profiles: string[]
    }
    access: string
    status: number
}
type categoryProps = {
    url?: string
    link?: string
}

export default function LoginPage() {
    const navigate = useNavigate()
    const [forms, setForms] = useState({
        email: '',
        password: '',
    })
    const [error, setError] = useState({ tag: '', content: '' })
    const [remember, setRemember] = useState(false)
    const [loading, setLoading] = useState(false)


    const handleForms = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const handleSubmission = async (e: any) => {
        e.preventDefault()
        localStorage.removeItem(MechanicRequestLocal)
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' })
        if (!forms.password) return setError({ tag: 'password', content: 'password is required' })
        let result, response: responseProps;
        setLoading(true)
        response = await clientPostUrl(Apis.auth.login, forms)
        try {
            setError({ tag: '', content: '' })
            // check for admin
            if (response?.user?.available_profiles.includes('Admin')) return toast.error("Unable to access the admin through this portal")

            console.log(response)
            Cookies.set(CookieName, response?.access)
            Cookies.set(CategoryCookie, response?.user?.category)
            Swals('Success', 'Login successful', 'success')

            const getCategory = BusinessPageLinks.find(ele => ele.tag === response?.user?.category)
            if (getCategory) {
                result = await fetchUrl(getCategory.api)
                if (result?.id) {
                    return navigate(getCategory.url)
                } else {
                    await new Promise((resolve, reject) => setTimeout(resolve, 2000))
                    return navigate(getCategory.link)
                }
            } else {
                const findLink = LoginPageLinks.find(ele => ele.tag === response?.user?.category)
                if (findLink) {
                    return navigate(`${findLink.link}`)
                }
            }

        } catch (error) {
            if (response?.status === 200) {
                const getCategory: categoryProps | undefined = BusinessPageLinks.find(ele => ele.tag === response?.user?.category)
                if (response?.user?.available_profiles?.length > 0) {
                    return navigate(`${getCategory?.url}`)
                } else {
                    return navigate(`${getCategory?.link}`)
                }
            } else {
                Swals('Error Occured', `${CatchError(error)}`, 'error')
            }
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="w-11/12 mx-auto max-w-xl mt-10">
            <div className='w-full h-full flex flex-col gap-3 justify-center'>
                <div className="w-fit mx-auto"><Imaged src="/images/logo.svg" width={130} height={100} alt="NSpare" /></div>
                <div className="font-semibold text-3xl text-center mt-8">Log in to your account</div>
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
                    <a
                        href={`https://accounts.google.com/o/oauth2/v2/auth?redirect_uri=https://NSpare.vercel.app/&prompt=consent&response_type=code&client_id=121342530762-0fa6bfmb1u0dvk8ecvptdmh5mjvo91mm.apps.googleusercontent.com&scope=openid%20email%20profile&access_type=offline`}
                        className='flex items-center justify-center gap-2 border w-full shadow-md py-2 px-4 rounded-lg'> <Imaged src="/images/av24.svg" width={20} height={100} alt="NSpare" /> Sign in with Google</a>
                    <div className="flex items-center mt-5 justify-center text-slate-500 gap-2">Don’t have an account? <Link to="/signup" className='text-primary'>Sign up</Link> </div>
                </form>

            </div>
        </div>
    )
}
