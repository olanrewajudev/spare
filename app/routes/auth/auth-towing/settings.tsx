import { useState } from 'react'
import TowBusinessSetting from '~/components/towing/TowBusinessSetting'
import TowPasswordManager from '~/components/towing/TowPasswordManager'
import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, Swals } from '~/utils/functions'


export default function TowingSettingsPage() {
    const [forms, setForms] = useState({
        "title": "",
        "message": ""
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState({tag: '', content: ''})
    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function SendFeedbackSupport(e: any) {
        e.preventDefault()
        if(!forms.title) return setError({tag: 'title', content: 'Feedback title is required'})
        if(!forms.message) return setError({tag: 'message', content: 'Feedback content is required'})
            setLoading(true)
        try {
            await postUrl(Apis.support.feedback, forms)
            Swals('Success', 'Your request has been submitted successfully', 'success')
            setForms({
                "title": "",
                "message": ""
            })
        } catch (error) {
            Swals('Error', CatchError(error), 'error')
        }finally {
            setLoading(false)
        }
    }

    return (
        <div className='w-11/12 md:w-10/12 mx-auto'>
            <div className="">
                {/* business settings */}
                <TowBusinessSetting />
                {/* password */}
                <TowPasswordManager />
                {/* feedback */}
                <div className="">
                    <div className="grid grid-cols-1 md:grid-cols-2 border-b mb-3 mt-10 pb-3">
                        <div className="">
                            <div className="text-xl font-medium">Feedback & Support</div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 border-b mb-3 mt-10 pb-3">
                        <div className="">
                            <div className="text-xl font-medium">Feedback</div>
                            <div className="text-sm text-slate-500">Leave feedback on your NSpare experience here</div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-5">
                        <form onSubmit={SendFeedbackSupport} className="mb-3 pb-3">
                            <div className="grid grid-cols-1 lg:grid-cols-7 gap-3 w-11/12 lg:w-4/5">
                                <div className="text-sm lg:col-span-2">Title</div>
                                <div className="lg:col-span-5">
                                    <Forminput value={forms.title} name="title" onChange={handleForms} isError={error.tag === 'title' ? error.content : ''} placeholder={'Business Name'} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-8 gap-3 w-11/12">
                                <div className="text-sm lg:col-span-2">Feedback</div>
                                <div className="lg:col-span-6">
                                    <Forminput maxLength={500} value={forms.message} name="message" onChange={handleForms} isError={error.tag === 'message' ? error.content : ''} formtype="textarea" placeholder={'Messsage'} />
                                    <div className="text-sm text-slate-400">{forms.message?.length}/500 characters left</div>
                                    <div className="flex items-center justify-end gap-4">
                                        <button className="border border-slate-400 capitalize py-2 mt-6 px-4 rounded-lg">cancel</button>
                                        <Formbutton loading={loading} className={'bg-purple !py-2'} title="Save" />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                {/* support */}
                {/* <div className="">
                    <div className="grid grid-cols-1 md:grid-cols-2 border-b mb-3 mt-10 pb-3">
                        <div className="">
                            <div className="text-xl font-medium">Support</div>
                            <div className="text-sm text-slate-500">Also reach out to us for any issues you have using NSpare</div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-5">
                        <div className="mb-3 pb-3">
                            <div className="grid grid-cols-1 lg:grid-cols-7 gap-3 w-11/12 lg:w-4/5">
                                <div className="text-sm lg:col-span-2">Issue title</div>
                                <div className="lg:col-span-5">
                                    <Forminput formtype="text" placeholder={'Business Name'} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-8 w-11/12">
                                <div className="text-sm lg:col-span-2">Message</div>
                                <div className="lg:col-span-6">
                                    <Forminput formtype="textarea" placeholder={'Business Name'} />
                                    <div className="text-sm text-slate-400">500 characters left</div>
                                    <div className="flex items-center justify-end gap-4">
                                        <button className="border border-slate-400 capitalize py-2 mt-6 px-4 rounded-lg">cancel</button>
                                        <Formbutton className={'bg-purple !py-2'} title="Save" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    )
}
