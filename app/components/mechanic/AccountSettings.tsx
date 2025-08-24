

import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import React, { useState } from 'react'
import { CatchError, Swals } from '~/utils/functions'
import { Apis, fetchUrl, patchUrl } from '~/services/Apis'
import { MenuItem } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { dispatchProfile } from '~/lib/reducer'
import type { RootState } from '~/lib/store'

const GenderOptions = [
    "Male", "Female"
]

const AccountSettings = () => {
const {profile} = useSelector((state: RootState) => state.data)
const dispatch = useDispatch()
    const [loading, setLoading] = useState(false)
    const [forms, setForms] = useState({
        first_name: profile?.first_name ?? '',
        last_name: profile?.last_name ?? '',
        username: profile?.username ?? '',
        gender: profile?.gender ?? '',
        address: profile?.address ?? '',
        city: profile?.city ?? '',
        state: profile?.state ?? '',
        country: profile?.country ?? '',
    })
    const [error, setError] = useState({ tag: '', content: '' })

    const handleForms = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    const HandleSubmission = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!forms.first_name) return setError({ tag: 'first_name', content: 'First Name is required' })
        if (!forms.last_name) return setError({ tag: 'last_name', content: 'Last Name is required' })
        if (!forms.username) return setError({ tag: 'username', content: 'Username is required' })
        if (!forms.gender) return setError({ tag: 'gender', content: 'gender is required' })

            const formData = {
                ...forms,
            }
        try {
            setLoading(true)
            setError({ tag: '', content: '' })
            await patchUrl(Apis.user_profile.update_me, formData)
            const result = await fetchUrl(Apis.user_profile.me)
            dispatch(dispatchProfile(result))
            Swals('Request successful', 'Profile updated successfully', 'success')
        } catch (e: any) {
            Swals('Request failed', `${CatchError(e)}`, 'error')
        }finally {
            setLoading(false)
        }
    }

    return (
        <div className='mt-5 w-full'>
            <div className="bg-[#f4f4f4] my-5 w-full h-0.5 rounded-full"></div>
            <div className="lg:w-[70%]">

                <form onSubmit={HandleSubmission} className='w-full '>
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-5 w-full">
                        <div className="w-full">
                            <Forminput isError={error.tag === 'first_name' ? error.content : ''} label="First name" name="first_name" value={forms.first_name} onChange={handleForms} placeholder={`Enter first name`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'last_name' ? error.content : ''} label="Last name" name="last_name" value={forms.last_name} onChange={handleForms} placeholder={`Enter last name`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'username' ? error.content : ''} label="User name" name="username" value={forms.username} onChange={handleForms} placeholder={`Enter username`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'address' ? error.content : ''} label="Address" name="address" value={forms.address} onChange={handleForms} placeholder={`Enter address`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'city' ? error.content : ''} label="City" name="city" value={forms.city} onChange={handleForms} placeholder={`Enter city`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'state' ? error.content : ''} label="State" name="state" value={forms.state} onChange={handleForms} placeholder={`Enter state`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'country' ? error.content : ''} label="Country" name="country" value={forms.country} onChange={handleForms} placeholder={`Enter country`} />
                        </div>
                        <div className="w-full">
                            <Forminput isError={error.tag === 'gender' ? error.content : ''} label="Gender" name="gender" value={forms.gender} onChange={handleForms} formtype='select'>
                                {GenderOptions.map((item: any, index: any) => (
                                <MenuItem key={index} value={item}>{item}</MenuItem>
                                ))}
                            </Forminput>
                        </div>
                    </div>
                    <Formbutton loading={loading} title={`Save changes`} />
                </form>
            </div>
        </div>
    )
}

export default AccountSettings