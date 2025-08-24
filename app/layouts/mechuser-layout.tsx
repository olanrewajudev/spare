
import MechHeader from '~/components/mechanic/MechHeader'
import MechNav from '~/components/mechanic/MechNav'
import { dispatchBusiness } from '~/lib/reducer'
import { Apis, fetchUrl } from '~/services/Apis'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'


export default function MechLayout({children}: {children: React.ReactNode}) {
  const dispatch = useDispatch()

  useEffect(() => {
    (async () => {
      const response = await fetchUrl(Apis.mechanics.my_business)
      dispatch(dispatchBusiness(response))
    })()
  }, [dispatch])
  
  return (
    <div>
        <MechHeader shadow={false} />
        <MechNav/>
        <div className="mb-5 ">
        {children}
        </div>
    </div>
  )
}
