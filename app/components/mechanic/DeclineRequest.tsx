import Formbutton from '~/utils/Formbutton'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { Apis, postUrl } from '~/services/Apis'
import { CatchError, Swals } from '~/utils/functions'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

type componentProps = {
    data: {
        id: number
    }
    closeview: () => void
    FetchRequest: () => void
    refetch: () => void
}

export default function DeclineRequest({ closeview, data, FetchRequest, refetch }: componentProps) {
    const [loading, setLoading] = useState(false)
    const { profile } = useSelector((state: RootState) => state.data)

    async function handleDeclineRequest() {
        setLoading(true)
        try {
            await postUrl(`${Apis.mechanics.appointments}/${data.id}/decline/`, {})
            Swals('Request Declined', 'the request has been successfully declined', 'success')
            refetch()
            FetchRequest()
            return closeview()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }
    return (
        <ModalLayout closeview={closeview}>
            <div className={`flex w-full items-center justify-center`}>
                <div className="bg-white inset-0  p-8 rounded-lg shadow-lg  w-full max-w-6xl mx-auto px-5">
                    <div className="flex items-center justify-between">
                        <h1 className='text-[1.1rem] font-bold'>Decline appointment</h1>
                        <div onClick={closeview} className="">
                            <Imaged className='cursor-pointer' src={'/mechuser/x.svg'} width={24} height={24} alt='NSpare' />
                        </div>
                    </div>
                    <hr className='my-5' />
                    <div className="text-center">Hi {profile.first_name} {profile.last_name}, Are you sure you want to decline this request?</div>
                    <div className="mt-10 grid grid-cols-2 gap-10">
                        <Formbutton onClick={closeview} className={'bg-slate-500'} title={`Cancel`} />
                        <Formbutton type="button" onClick={handleDeclineRequest} loading={loading} title={`Decline`} />
                    </div>
                </div>
            </div>
        </ModalLayout>
    )
}
