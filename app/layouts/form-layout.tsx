import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { Apis, fetchUrl } from '~/services/Apis'
import { CatchError, CookieName, LoginPageLinks, Swals } from '~/utils/functions'
import Cookies from 'js-cookie'
import { isExpired } from 'react-jwt'

export default function FormsLayout() {
    const [logout, setLogout] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        (async () => {
            try {
                const token = Cookies.get(CookieName)
                if (token) {
                    const exp = isExpired(token)
                    if (!exp) {
                        const response = await fetchUrl(Apis.user_profile.me)
                        if(response?.type === 'client_error') return setLogout(1)
                        const findLink = LoginPageLinks.find(ele => ele.tag === response.category)
                        if(findLink) {
                            setLogout(2)
                            return navigate(`${findLink.link}`)
                        }
                    }else {setLogout(1)}
                }else {setLogout(1)}
            } catch (error) {
                Swals('Error Occured', `${CatchError(error)}`, 'error')
                return setLogout(1)
            }
        })()
        // eslint-disable-next-line
    }, [navigate])

    if (logout === 0) return (
        <div className='fixed top-0 left-0 w-full h-screen flex items-center justify-center'>
            <div className="lds-ripple"><div></div><div></div></div>
        </div>
    )

    if (logout === 1) return (
        <div>
            <Outlet />
        </div>
    )
}