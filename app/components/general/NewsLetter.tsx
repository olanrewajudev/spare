import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import React, { useState } from 'react'
import { toast } from 'sonner'

export default function NewsLetter() {
    const [email, setEmail] = useState("")
    const [errors, setErrors] = useState("")
    const [loading, setLoading] = useState(false)

    function handleForm(e?: any) {
        setEmail(e.target.value)
    }

    async function HandleSubmission() {
        if (!email) return setErrors("Email address is required")
        setEmail("")
        try {
            setLoading(true)
            await new Promise((resolve, reject) => setTimeout(resolve, 2000))
        } catch (error) {
            toast.error(`${(error as Error).message}`)
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className='w-11/12 mx-auto lg:w-10/12 border-b pb-10'>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                <div className="lg:col-span-3">
                    <div className="text-xl">Join our newsletter</div>
                    <div className="text-slate-500">We’ll send you a nice letter once per week. No spam.</div>
                </div>
                <div className=" col-span-2">
                    <form onSubmit={HandleSubmission}>
                        <div className="gap-6 flex items-center">
                            <div className="w-full">
                                <Forminput
                                    value={email}
                                    onChange={handleForm}
                                    name="email"
                                    isError={errors ? errors : ''}
                                    placeholder={'Enter your email'} />
                            </div>
                            <div className="-mt-10"> <Formbutton title="Subscribe" loading={loading} /> </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
