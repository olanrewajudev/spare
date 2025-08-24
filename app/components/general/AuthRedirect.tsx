

import { BusinessPageLinks, fetchUrl } from '~/services/Apis'
import { CategoryCookie, CookieName, LoginPageLinks } from '~/utils/functions'
import Cookies from 'js-cookie'
import React, { useEffect } from 'react'
import Lottie from 'lottie-react'
import animationLogo from "~/lottie/Logo.json"
import { useNavigate } from 'react-router'

type componentProps = {
    signIn: {
        access: string
        user: {
            category: string 
            available_profiles: string[]
        }
    }
}

function AuthRedirect({ signIn }: componentProps) {
    const navigate = useNavigate()
    const [loading, setLoading] = React.useState(true)

    useEffect(() => {

        (async () => {
            try {
                if (signIn?.access) {
                    setLoading(true)
                    Cookies.set(CookieName, signIn?.access)
                    Cookies.set(CategoryCookie, signIn?.user?.category)

                    // check for admin
                    if (signIn?.user?.available_profiles.includes('Admin')) return navigate('/admin')

                    const getCategory = BusinessPageLinks.find(ele => ele.tag === signIn?.user?.category)
                    if (getCategory) {
                        const result = await fetchUrl(getCategory.api)
                        if (result?.id) {
                            return navigate(getCategory.url)
                        } else {
                            await new Promise((resolve, reject) => setTimeout(resolve, 2000))
                            return navigate(getCategory.link)
                        }
                    } else {
                        const findLink = LoginPageLinks.find(ele => ele.tag === signIn?.user?.category)
                        if (findLink) {
                            return navigate(`${findLink.link}`)
                        }
                    }
                }
            } catch (error) {
                console.log('error', error)
                return navigate('/login')
            } finally {
                setLoading(false)
            }
        })()
    })

    if (loading) return (
        <div className=' h-screen fixed top-0 w-full right-0 bg-white/70 z-[9999]'>
            <div className="flex items-center justify-center size-full backdrop-blur-sm">
                <Lottie
                    animationData={animationLogo}
                    className="w-auto h-12"
                    loop={true}
                />
            </div>
        </div>
    )
    return (
        <div></div>
    )
}


export default AuthRedirect