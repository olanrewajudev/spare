import { Apis, deleteUrl, patchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError } from '~/utils/functions'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import Imaged from '~/utils/Imaged'
import React, { useState } from 'react'
import { toast } from 'sonner'

type componentProps = {
    refetch: () => void
    onClose: () => void
    singles: {
        brand?: string
        model?: string
        year?: string
        front_view?: string
        right_view?: string
        left_view?: string
        back_view?: string
        engine_view?: string
        id?: number
        faulty?: boolean
    }
}

function VehicleForm({ refetch, singles, onClose }: componentProps) {
    const [forms, setForms] = useState({
        brand: singles?.brand ?? '',
        model: singles?.model ?? '',
        year: singles?.year ?? '',
        faulty: singles?.faulty ?? true,
    })
    const [frontView, setFrontView] = useState({ img: singles?.front_view ?? '', file: null })
    const [rightView, setRightView] = useState({ img: singles?.right_view ?? '', file: null })
    const [leftView, setLeftView] = useState({ img: singles?.left_view ?? '', file: null })
    const [backView, setBackView] = useState({ img: singles?.back_view ?? '', file: null })
    const [engineView, setEngineView] = useState({ img: singles?.engine_view ?? '', file: null })
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    const [screen, setScreen] = useState(1)

    function handleForms(e: any) {
        setForms({
            ...forms, [e.target.name]: e.target.value
        })
    }

    async function ConfirmDeleteAction() {
        try {
            setLoading(true)
            const response = await deleteUrl(`${Apis.user_vehicles.call}${singles?.id}/`)
            console.log(response)
            refetch()
            toast.success('Vehicle deleted successfully')
            setScreen(1)
            return onClose()
        } catch (error) {
            toast.error(CatchError(error))
        } finally {
            setLoading(false)
        }
    }

    async function HandleSubmission(e: any) {
        e.preventDefault()
        try {
            if (!forms.brand) return setError({ tag: 'brand', content: 'Vehicle brand is required' })
            if (!forms.model) return setError({ tag: 'model', content: 'Vehicle model is required' })
            if (!forms.year) return setError({ tag: 'year', content: 'Vehicle Year is required' })
            if (!frontView.file) return setError({ tag: 'frontView', content: 'Vehicle front View is required' })
            if (!backView.file) return setError({ tag: 'backView', content: 'Vehicle back view is required' })
            setError({ tag: '', content: '' })
            setLoading(true)
            const formdata = new FormData()
            formdata.append("brand", forms.brand)
            formdata.append("model", forms.model)
            formdata.append("year", forms.year)
            formdata.append("faulty", `${forms.faulty}`)
            formdata.append("front_view", frontView.file)
            formdata.append("back_view", backView.file)
            if (rightView.file) { formdata.append("right_view", rightView.file) }
            if (leftView.file) { formdata.append("left_view", leftView.file) }
            if (engineView.file) { formdata.append("engine_view", engineView.file) }
            if (singles?.id) {
                await patchUrl(`${Apis.user_vehicles.call}${singles?.id}/`, formdata, 'FILE')
            } else {
                await postUrl(Apis.user_vehicles.call, formdata, 'FILE')
            }
            refetch()
            toast.success(singles?.id ? 'Vehicle updated successfully' : 'Vehicle added successfully')
            return onClose()
        } catch (error) {
            toast.error(CatchError(error))
        } finally {
            setLoading(false)
        }
    }
    return (
        <div>
            <form onSubmit={HandleSubmission}>

                {screen === 2 && <div>
                    <div className="text-center">Are your sure you want to <span className="text-red-600">delete</span> this vehicle information?</div>
                </div>}
                {screen === 1 && <div className="h-[60dvh] overflow-y-auto scrolls scroll-smooth px-1.5">
                    <div className="grid grid-cols-1">
                        <div className="">Vehicle brand</div>
                        <div className="">
                            <Forminput
                                isError={error.tag === 'brand' ? error.content : ''}
                                name="brand"
                                value={forms.brand}
                                onChange={handleForms}
                                placeholder="Brand" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="">Year of manufacture</div>
                        <div className="">
                            <Forminput
                                isError={error.tag === 'year' ? error.content : ''}
                                name="year"
                                value={forms.year}
                                onChange={handleForms}
                                placeholder="Year" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="">Vehicle model</div>
                        <div className="">
                            <Forminput
                                isError={error.tag === 'model' ? error.content : ''}
                                name="model"
                                value={forms.model}
                                onChange={handleForms}
                                placeholder="Model" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="">
                            <div className="">Documentation</div>
                            <div className="text-slate-500">Upload pictures, videos and documents</div>
                        </div>
                        <div className="space-y-3">
                            <HandleImageUploadComponent image={frontView} setImage={setFrontView} isError={error.tag === 'frontView' ? error.content : ''} />
                            <HandleImageUploadComponent image={backView} setImage={setBackView} isError={error.tag === 'backView' ? error.content : ''} />
                            <HandleImageUploadComponent image={rightView} setImage={setRightView} isError={error.tag === 'rightView' ? error.content : ''} />
                            <HandleImageUploadComponent image={leftView} setImage={setLeftView} isError={error.tag === 'leftView' ? error.content : ''} />
                            <HandleImageUploadComponent image={engineView} setImage={setEngineView} isError={error.tag === 'engineView' ? error.content : ''} />
                        </div>
                    </div>
                </div>}
                {!singles?.id ? <Formbutton title="Submit" loading={loading} /> :
                    screen === 1 ?
                        <div className="grid grid-cols-2 gap-10">
                            <Formbutton onClick={() => setScreen(2)} title="Delete" className={'bg-red-600'} type="button" />
                            <Formbutton title="Submit" className={'!bg-purple'} loading={loading} />
                        </div> :
                        <div className="grid grid-cols-5 gap-10">

                            <div className="col-span-2">
                                <Formbutton onClick={() => setScreen(1)} title="Cancel" className={'bg-slate-400'} type="button" />
                            </div>
                            <div className="col-span-4">
                                <Formbutton type="button" onClick={ConfirmDeleteAction} title="Confirm Action" className={'!bg-red-600'} loading={loading} />
                            </div>
                        </div>
                }
            </form>
        </div>
    )
}

export default VehicleForm