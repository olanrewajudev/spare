
import React, { useState } from 'react'
import { CategoryCookie, CookieName } from '~/utils/functions'
import Cookies from 'js-cookie'
import Formbutton from '~/utils/Formbutton'
import { useDispatch, useSelector } from 'react-redux'
import { dispatchProfile } from '~/lib/reducer'
import { useNavigate } from 'react-router'
import type { RootState } from '~/lib/store'
import ModalLayout from '~/utils/ModalLayout'

type componentProps = {
  closeview: () => void
}


export default function LogoutModal({ closeview }: componentProps) {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {profile} = useSelector((state: RootState) => state.data)


  function LogoutAccount() {
    setLoading(true)
    Cookies.remove(CookieName)
    Cookies.remove(CategoryCookie)
    setTimeout(() => setLoading(false), 2000)
    dispatch(dispatchProfile({}))
    return navigate('/login')
  }


  return (
    <ModalLayout closeview={closeview}>
      <div className="bg-white !text-sm p-5 rounded-lg mx-auto">
        <div className="text-center">Hi, <span className="font-bold">{profile?.first_name}</span> , are you sure you want to logout?.</div>
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-2 md:gap-5 mt-10">
          <div className='mt-6 md:col-span-1'><button onClick={closeview} className="bg-slate-300 rounded-lg py-4 px-4 w-full capitalize">Cancel</button></div>
          <div className="md:col-span-2 text-sm">
            <Formbutton loading={loading} onClick={LogoutAccount} className="bg-primary text-white text-sm rounded-lg py-3 px-4 w-full capitalize" title="Yes, Logout" />
          </div>
        </div>
      </div>
    </ModalLayout>
  )
}
