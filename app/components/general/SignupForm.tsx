
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import Imaged from '~/utils/Imaged'
import { CatchError, Swals } from '~/utils/functions'
import { MenuItem } from '@mui/material'
import React, { useState } from 'react'
import { FaArrowLeft } from 'react-icons/fa6'
import CountryStates from './CountryStates'
import { Apis, clientPostUrl } from '~/services/Apis'
import { Link, useNavigate } from 'react-router'

const Genders = [
    { title: 'Male', content: 'Male' },
    { title: 'Female', content: 'Female' },
]

type componentProps = {
    params: {
        label?: string
        name?: string
    }
}

    interface CreateAccountEvent extends React.FormEvent<HTMLFormElement> {}

    interface FormData {
        email: string;
        phone_number: string;
        first_name: string;
        last_name: string;
        password: string;
        gender: string;
        username: string;
        category: string;
        address: string;
        city: string;
        state: string;
        country: string;
    }

    interface ApiResponse {
        status: number;
        data: {
            detail: string;
            [key: string]: any;
        };
    }

export default function SignupForm({ params }: componentProps) {
    const [error, setError] = useState({ tag: '', content: '' })
    const activeAccount = params.label?.replace('%20', ' ')
    const dataParams = activeAccount === 'Vehicle Owners' ? 'Vehicle owner' : activeAccount
    const [forms, setForms] = useState({
        "email": "",
        "phone_number": "",
        "first_name": "",
        "last_name": "",
        "password": "",
        "gender": "",
        "username": "",
        "category": params.name ?? '',
        "address": "",
        "city": "",
        "state": "",
        "country": ""
    })
    const [loading, setLoading] = useState(false)
    const [dailcode, setDailcode] = useState('+234')
    const [agree, setAgree] = useState(false)
    const navigate = useNavigate()


    const handleForms = (e: React.ChangeEvent<HTMLInputElement>) => {
            setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const CreateAccount = async (e: CreateAccountEvent) => {
        e.preventDefault();
        if (!forms.first_name) return setError({ tag: 'first_name', content: 'First Name is required' });
        if (!forms.last_name) return setError({ tag: 'last_name', content: 'Last Name is required' });
        if (!forms.gender) return setError({ tag: 'gender', content: 'Gender is required' });
        if (!forms.username) return setError({ tag: 'username', content: 'Username is required' });
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' });
        if (!forms.phone_number) return setError({ tag: 'phone_number', content: 'Phone number is required' });
        if (!dailcode) return setError({ tag: 'phone_number', content: 'Select a country dail code' });
        if (!forms.country) return setError({ tag: 'country', content: 'Country/State is required' });
        if (!forms.state) return setError({ tag: 'state', content: 'Country/State is required' });
        if (!forms.city) return setError({ tag: 'city', content: 'City is required' });
        if (!forms.address) return setError({ tag: 'address', content: 'Address is required' });
        if (!forms.password) return setError({ tag: 'password', content: 'Password is required' });
        if (forms.password.length < 8) return setError({ tag: 'password', content: 'Password must be at least 8 characters' });
        if (!agree) return setError({ tag: 'agree', content: 'You have to agree to our terms and policy to continue' });
        const formData: FormData = {
            ...forms,
            phone_number: `${dailcode}${forms.phone_number}`
        };
        setLoading(true);
        try {
            const response: ApiResponse = await clientPostUrl(Apis.auth.register, formData);
            if(response.status === 201) {
                Swals('Success', `${response.data.detail}`, 'success');
                setTimeout(() => {
                    navigate(`/signup/verify_email?email=${forms.email}`);
                }, 2000);
            }
        } catch (error) {
            //
            Swals('Error', CatchError(error), 'error');
        } finally {
            setLoading(false);
        }
    };

    const setup = (val: {dial_code: string}) => {
        setDailcode(val.dial_code)
    }

    const onChangeState = (val: string) => {
        setForms({ ...forms, state: val })
    }

    const onChangeCountry = (val: string) => {
        setForms({ ...forms, country: val })
    }


    return (
        <div className='w-11/12 max-w-xl mx-auto mt-10'>
            <div className="w-fit mx-auto"><Imaged src="/images/logo.svg" className='size-20' /></div>
            <div className="font-semibold text-3xl text-center mt-8 flex items-center justify-center gap-3"> <Link to="/signup"><FaArrowLeft /></Link> Create an account</div>
            <div className="text-center font-extralight text-slate-500">Start your journey on NSpare as a {dataParams}</div>

            <form className='flex flex-col justify-center gap-3 mt-10' onSubmit={CreateAccount}>
                <div className="grid grid-cols-2 gap-5">
                    <Forminput isError={error.tag === 'first_name' ? error.content : ''} name="first_name" value={forms.first_name} onChange={handleForms} label="First name*" placeholder={'Enter First name'} />
                    <Forminput isError={error.tag === 'last_name' ? error.content : ''} name="last_name" value={forms.last_name} onChange={handleForms} label="Last name*" placeholder={'Enter Last name'} />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <Forminput isError={error.tag === 'gender' ? error.content : ''} name="gender" value={forms.gender} onChange={handleForms} label="Gender*" placeholder={'Gender'} formtype="select">
                        {Genders.map((item: any, index: any) => (
                            <MenuItem key={index} value={item.title}>{item.content}</MenuItem>
                        ))}
                    </Forminput>
                    <Forminput label="Username" isError={error.tag === 'username' ? error.content : ''} name="username" value={forms.username} onChange={handleForms} placeholder={'Enter your email address'} />
                </div>
                <Forminput label="Email address" isError={error.tag === 'email' ? error.content : ''} name="email" value={forms.email} onChange={handleForms} placeholder={'Enter your email address'} />
                <Forminput isError="" setup={setup} phoneError={error.tag === 'phone_number' ? error.content : ''} name="phone_number" value={forms.phone_number} onChange={handleForms} formtype="phone" />
                <CountryStates onChangeState={onChangeState} onChangeCountry={onChangeCountry} isError={['country', 'state'].includes(error.tag) ? { tag: error.tag, content: error.content } : ''} />
                <Forminput label="City" isError={error.tag === 'city' ? error.content : ''} name="city" value={forms.city} onChange={handleForms} />
                <Forminput label={`${params.name === 'TOWING_SERVICE' ? 'Towing Service Address' : 'Address'}`} isError={error.tag === 'address' ? error.content : ''} name="address" value={forms.address} onChange={handleForms} />
                <Forminput isError={error.tag === 'password' ? error.content : ''} name="password" value={forms.password} onChange={handleForms} formtype="password" label={'Password*'} placeholder={'Create a password'} />
                <div className="text-slate-500 font-light">Must be at least 8 characters.</div>
                <div className="flex items-center gap-3">
                    <div> <div onClick={() => setAgree(prev => !prev)} className={`size-5 rounded-md ${agree ? 'bg-primary' : 'bg-slate-200'} cursor-pointer`}></div> </div>
                    <div className="">I  have read and agreed to accept the privacy policy and Terms and Conditions of NSpare.</div>
                </div>
                {error.tag === 'agree' && <div className="text-sm text-red-700">{error.content}</div>}
                <Formbutton loading={loading} type="submit" title="Create account" />
                <button
                    type="button"
                    onClick={() => Swals('Not Available', 'Google signup not available at the moment', 'info')}
                    className='flex items-center justify-center gap-2 border border-slate-300 w-full shadow-md py-2 px-4 rounded-lg'> <Imaged src="/images/av24.svg" /> Sign up with Google</button>
                <div className="flex items-center mt-5 justify-center text-slate-500 gap-2">Already have an account? <Link to="/login" className='text-primary'>Sign in</Link> </div>
            </form>
        </div>
    )
}
