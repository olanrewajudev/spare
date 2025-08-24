import { dispatchProfile } from '~/lib/reducer'
import { Apis, fetchUrl } from '~/services/Apis'
import { CatchError, CategoryCookie, CookieName, Swals } from '~/utils/functions'
import Cookies from 'js-cookie'
import React, { useEffect, useState } from 'react'
import { isExpired } from 'react-jwt'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const [login, setLogin] = useState(false)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    useEffect(() => {
        (async () => {
            try {
                const token = Cookies.get(CookieName)
                if (!token) return navigate('/login')
                const exp = isExpired(token)
                if (exp) {
                    Cookies.remove(CookieName)
                    Cookies.remove(CategoryCookie)
                    Swals('Session Expired', 'Your session has expired, please login again', 'error')
                    return navigate('/login')

                }
                const response = await fetchUrl(Apis.user_profile.me)
                if (!response) {
                    Swals('Unauthorized', 'Kindly verify your email address to proceed', 'error')
                    setLogin(false)
                    return navigate('/login')
                }else {
                    setLogin(true)
                    dispatch(dispatchProfile(response))
                }
            } catch (error) {
                Swals('Error Occured', `${CatchError(error)}`, 'error')
                return navigate('/login')
            }
        })()
        // eslint-disable-next-line
    }, [navigate])

    if (!login) return (
        <div className='fixed top-0 left-0 w-full h-screen flex items-center justify-center'>
            <div className="lds-ripple"><div></div><div></div></div>
        </div>
    )

    if (login) return (
        <>
            {children}
        </>
    )
}
