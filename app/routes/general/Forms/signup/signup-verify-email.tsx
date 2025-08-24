

import { Apis, BusinessPageLinks, clientPostUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import PinForm from '~/utils/PinForm';
import { CatchError, CategoryCookie, CookieName, LoginPageLinks, MechanicRequestLocal, Swals, TowingRequestLocal } from '~/utils/functions';
import React, { Suspense, useLayoutEffect, useState } from 'react'
import Cookies from 'js-cookie';
import { useNavigate, useSearchParams } from 'react-router';


export default function VerifyEmailComponent() {
    const navigation = useNavigate()
    const [pins, setPins] = useState(['', '', '', '', '', '']);
    const checkPins = pins.join('')
    const [search,] = useSearchParams()
    const [loading, setLoading] = useState(false)
    const [loads, setLoads] = useState(false)

    useLayoutEffect(() => {
        if (!search.get('email')) return window.history.back()
    }, [search, navigation]);


    const Submit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (checkPins.length < 4) return Swals('Error', 'OTP not supplied', 'error')
        if (!search.get('email')) return Swals('Error', 'Email address not supplied', 'error')
        setLoading(true)
        const formData = {
            "otp": checkPins,
            "email": search.get('email')
        }
        let response;
            response = await clientPostUrl(Apis.auth.verify_user, formData)
        try {
            if (response.status === 200) {
                Cookies.set(CookieName, response.data?.access)
                Cookies.set(CategoryCookie, response.data?.user?.category)
                Swals('Account verified', 'Your account has been successfully activated', 'success')
                // check if there is an active mechanic request in localStorage 
                const activeRequest = JSON.parse(localStorage.getItem(MechanicRequestLocal) || '')
                const activeTowingRequest = JSON.parse(localStorage.getItem(TowingRequestLocal) || '')
                if (activeRequest?.mechanic) {
                    navigation(`/mechanics/${activeRequest.mechanic}?car_details=${activeRequest.car_details}&service_address=${activeRequest.service_address}&vehicle_make=${activeRequest.vehicle_make}&vehicle_model=${activeRequest.vehicle_model}&vehicle_year=${activeRequest.vehicle_year}&service=${activeRequest.service}`)

                    return localStorage.removeItem(MechanicRequestLocal)
                }
                if (activeTowingRequest?.mechanic) {
                    navigation(`/towing/${activeTowingRequest.mechanic}?car_details=${activeTowingRequest.car_details}&service_address=${activeTowingRequest.service_address}&vehicle_make=${activeTowingRequest.vehicle_make}&vehicle_model=${activeTowingRequest.vehicle_model}&vehicle_year=${activeTowingRequest.vehicle_year}&service=${activeTowingRequest.service}`)

                    return localStorage.removeItem(TowingRequestLocal)
                }
                const findBusinessLink = BusinessPageLinks.find(ele => ele.tag === response.data?.user?.category)
                if (findBusinessLink) return navigation(`${findBusinessLink.link}`)
                const findNormalLink = LoginPageLinks.find(ele => ele.tag === response.data?.user?.category)
                if (findNormalLink) return navigation(`${findNormalLink.link}`)
                return navigation(`/login`)

            }
        } catch (error) {
            if (response?.status === 200) {
                const getCategory = BusinessPageLinks.find(ele => ele.tag === response.data?.user?.category)
                if (response.data?.user?.available_profiles?.length > 0) {
                    return navigation(`${getCategory?.url}`)
                } else {
                    return navigation(`${getCategory?.link}`)
                }
            } else {
                Swals('Error Occured', `${CatchError(error)}`, 'error')
            }
        } finally {
            setLoading(false)
        }
    }

    const ResendOTP = async () => {
        if (!search.get('email')) return Swals('Error', 'Email address not supplied', 'error')
        setLoads(true)
        const formData = {
            email: search.get('email'),
        }
        try {
            const response = await clientPostUrl(Apis.auth.send_otp, formData)
            if (response.status === 200) return Swals('Request Submitted', `${response.data.detail}`, 'success')
        } catch (error) {
            Swals('Error', CatchError(error), 'error')
        } finally {
            setLoads(false)
        }
    }

    return (
        <div className='max-w-lg mt-20 w-11/12 mx-auto'>
            <div className='flex flex-col gap-8'>
                <div className='flex flex-col items-center gap-6'>
                    <div className='text-4xl font-semibold text-center'>Verify email</div>
                    <div className='text-lg text-center text-[grey] w-4/5'>Start your journey on NSpare</div>
                </div>
                <form onSubmit={Submit}>
                    <PinForm
                        pins={pins}
                        setPins={setPins}
                        className='bg-[#f9f8f9] !text-primary'
                    />
                    <div className="mt-8 flex flex-col items-center">
                        <div className='text-slate-400'>You haven't received the code?</div>
                        <div onClick={() => loads ? null : ResendOTP} className={`font-semibold ${loads ? 'cursor-not-allowed' : 'cursor-pointer'}`}>{loads ? 'Resending....' : 'Resend it'}</div>
                        {/* <div>(expires in: <span className='text-orange-500'>59 seconds</span>)</div> */}
                    </div>
                    <Formbutton loading={loading} title="Verify" className={`${checkPins.length < 6 ? '!bg-[#c7b8c7]' : '!bg-primary'}`} />
                </form>
            </div>
        </div>
    )
}
