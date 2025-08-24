
import Footer from '~/components/general/Footer'
import Header from '~/components/general/Header'
import { CatchError, CookieName } from '~/utils/functions'
import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { isExpired } from 'react-jwt'
import { Apis, fetchUrl } from '~/services/Apis'
import { useDispatch } from 'react-redux'
import { dispatchProfile } from '~/lib/reducer'
import { Outlet, useLocation } from 'react-router'
import Lottie from 'lottie-react'
import animationLogo from "~/lottie/Logo.json"



export default function GeneralLayout() {
const dispatch = useDispatch()
  const {pathname} = useLocation()

  const [show, setShow] = useState(false)
  useEffect(() => {
    (async () => {
      try {
        const token = Cookies.get(CookieName)
        const exp = isExpired(token || '')
        if (!exp) {
          const response = await fetchUrl(Apis.user_profile.me)
            dispatch(dispatchProfile(response))
        }
      } catch (error) {
        console.log('Error Occured', `${CatchError(error)}`, 'error')
      }
    })()
    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    (() => {
      setShow(false)
      setTimeout(() => {
        setShow(true)
      }, 2000);
    })()
  }, [pathname])

  if (!show) return (
    <div>
      <div className="flex items-center justify-center h-[100dvh]">
        <Lottie
          animationData={animationLogo}
          className="w-auto h-12"
          loop={true}
        />
      </div>
    </div>
  )

  if (show) return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
