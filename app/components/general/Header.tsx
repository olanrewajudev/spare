
import Imaged from '~/utils/Imaged'
import { HomeHeader } from '~/utils/pageUtils'
import React, { useCallback, useEffect, useState } from 'react'
import { SlMenu } from 'react-icons/sl'
import animationLogo from "~/lottie/Logo.json"
import { PiX } from 'react-icons/pi'
import { CookieName, localCart, LoginPageLinks } from '~/utils/functions'
import { Apis, fetchUrl } from '~/services/Apis'
import { useDispatch, useSelector } from 'react-redux'
import { dispatchCarts, dispatchProfile } from '~/lib/reducer'
import { FaShoppingCart } from 'react-icons/fa'
import Cookies from 'js-cookie'
import { isExpired } from "react-jwt"
import Lottie from "lottie-react"
import { Link } from 'react-router'
import type { RootState } from '~/lib/store'


function Header({ shadow = true }) {
  const [active, setActive] = useState(false)
  const HdIcon = active ? PiX : SlMenu
  const { profile } = useSelector((state: RootState) => state.data)
  const dispatch = useDispatch()
  const session = profile?.id ? LoginPageLinks.find(ele => ele.tag === profile?.category) : null
  const carts = JSON.parse(localStorage.getItem(localCart) ?? "[]")

  const handleClose = () => {
    setActive(false)
  }


  useEffect(() => {
    (async () => {
      try {
        if (!Cookies.get(CookieName)) return false
        const exp = isExpired(Cookies.get(CookieName) || "")
        if (exp) return false
        const response = await fetchUrl(Apis.user_profile.me)
        dispatch(dispatchProfile(response))
        // if (response.verified) {
        //   console.log(response, 'inside')
        //   dispatch(dispatchProfile(response))
        // }
      } catch (error) {
      }
    })()
    // eslint-disable-next-line
  }, [])

  function ShowCart() {
    // const carts = JSON.parse(localStorage.getItem(localCart)) ?? []

    const GetLocalCarts = useCallback((() => {
      const cartItems = JSON.parse(localStorage.getItem(localCart) ?? "[]")
      if (cartItems?.length < 0) {
        localStorage.setItem(localCart, JSON.stringify([]))
        return dispatch(dispatchCarts([]))
      }
    }), [])
    useEffect(() => {
      GetLocalCarts()
    }, [])
    return (
      <Link onClick={handleClose} to={`/spare-parts/cart`} className='relative'>
        <div className="absolute top-0 border-2 border-white left-9 bg-red-500 text-white text-[0.4rem] py-1 px-1.5 rounded-full">{carts?.length ?? 0}</div>
        <div className="font-medium text-zinc-500 py-3 px-4 truncate flex items-center gap-1"> | <FaShoppingCart className='text-primary text-xl' /> Cart</div>
      </Link>
    )
  }

  function UserLooks() {
    return (
      <Link onClick={handleClose} to={`${session?.link}`}>
        <div className="font-medium text-zinc-500 py-3 px-4 truncate flex items-center gap-1">
          <div className="relative size-8"> <Imaged src={profile?.profile_image || ''} className="size-full object-cover rounded-full" /> </div>
          <div className="">{profile?.first_name}</div>
        </div>
      </Link>
    )
  }


  return (
      <div className={`sticky top-0 left-0 w-full bg-white z-20 ${shadow ? 'shadow-xl' : 'border-b'}`}>
        <div className="flex items-center justify-between w-11/12 mx-auto xl:w-10/12 py-1">
          <div className=""> <Link onClick={handleClose} to="/">
            <Lottie
              animationData={animationLogo}
              className="w-auto h-10 md:h-10 lg:h-12"
              loop={true}
            />
          </Link> </div>
          <div className="lg:hidden flex items-center gap-3">
              <ShowCart />
            <div>
              <HdIcon
              onClick={() => setActive(prev => !prev)}
              className='text-4xl cursor-pointer hover:bg-slate-200 p-2 rounded-md transition-all' />
            </div>
          </div>
          <div className="lg:flex items-center hidden">
            {HomeHeader.map((item: any, index: any) => (
              <Link onClick={handleClose} to={`${item.link}`} key={index}>
                <div className="font-medium text-sm text-zinc-500 py-2 px-2 lg:px-4 truncate">{item.title}</div>
              </Link>
            ))}
          </div>
          <div className="lg:flex items-center gap-2 lg:gap-5 hidden">
            {!profile?.id ? <>
              <Link onClick={handleClose} to={`/login`}>
                <div className="font-medium text-zinc-500 py-3 px-4 truncate">Log in</div>
              </Link>
              <Link onClick={handleClose} to={`/signup`}>
                <div className="font-medium text-zinc-500 py-3 px-4 truncate">Sign up</div>
              </Link>
              <ShowCart />
            </> : <>
              <UserLooks />
              <ShowCart />
            </>}
          </div>
        </div>
        <div className={`${active ? 'h-[25rem]' : 'h-0'} lg:hidden transition-all overflow-hidden`}>
          <div className="flex flex-col">
            {HomeHeader.map((item: any, index: any) => (
              <Link onClick={handleClose} to={`${item.link}`} key={index}>
                <div className="font-medium text-zinc-500 py-2 px-4 truncate">{item.title}</div>
              </Link>
            ))}
            {!profile?.id ? <>
              <Link onClick={handleClose} to={`/login`}>
                <div className="font-medium text-zinc-500 py-3 px-4 truncate">Log in</div>
              </Link>
              <Link onClick={handleClose} to={`/signup`}>
                <div className="font-medium text-zinc-500 py-3 px-4 truncate">Sign up</div>
              </Link>
              <ShowCart />
            </> : <>
              <UserLooks />
              <ShowCart />
            </>}
          </div>
        </div>
      </div>
  )
}

export default Header