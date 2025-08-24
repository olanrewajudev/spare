

import { Apis, patchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, SideTags, TopTags } from '~/utils/functions'
import { MenuItem } from '@mui/material'
import React, { useState } from 'react'
import { toast } from 'sonner'
import type { videoProps } from 'global'
import Imaged from '~/utils/Imaged'

type componentProps = {
    data: videoProps
    closeview: () => void 
    refetch: () => void 
}

const TutorialModal = ({ closeview, data, refetch }: componentProps) => {
    const [forms, setForms] = useState({
        "title": data?.title ?? "",
        "description": data?.description ?? "",
        "video_url": data?.video_url ?? "",
        "language": data?.language ?? "",
        "user_type": data?.user_type ?? ""
    })
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    function onChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForms({
            ...forms, [e.target.name]: e.target.value
        })
    }

    async function HandleSUbmission(e: React.FormEvent) {
        e.preventDefault()
            setLoading(true)
        try {
            if (!forms.title) return setErrors({ tag: 'title', content: 'Title is required' })
            if (!forms.video_url) return setErrors({ tag: 'video_url', content: 'Youtube video url is required' })
            if (!forms.language) return setErrors({ tag: 'language', content: 'Language type is required' })
            if (!forms.user_type) return setErrors({ tag: 'user_type', content: 'user_type is required' })
            data?.id ? await patchUrl(`${Apis.webs.update}${data?.id}/`, forms) : await postUrl(Apis.webs.create, forms)
            toast.success(`Tutorial Saved`)
            closeview()
            refetch()
        } catch (error) {
            toast.error(`${CatchError(error)}`)
        } finally {
            setLoading(true)
        }
    }
    return (
            <>
                <form onSubmit={HandleSUbmission}>
                    <div className="cursor-pointer"><Imaged onClick={closeview} src={`/admin/disputeicon.svg`}className='size-16' /></div>
                    <Forminput
                        name="title"
                        content="Title"
                        onChange={onChange}
                        value={forms.title}
                        isError={errors.tag === 'title' ? errors.content : ''}
                    />
                    <Forminput
                        name="video_url"
                        content="Youtube URL"
                        onChange={onChange}
                        value={forms.video_url}
                        isError={errors.tag === 'video_url' ? errors.content : ''}
                    />
                    <Forminput
                        name="language"
                        content="Language"
                        onChange={onChange}
                        value={forms.language}
                        formtype="select"
                        isError={errors.tag === 'language' ? errors.content : ''}
                    >
                        {TopTags.map((item: any, index: any) => (
                            <MenuItem key={index} value={item.tag}>{item.title}</MenuItem>
                        ))}
                    </Forminput>
                    <Forminput
                        name="user_type"
                        content="User Type"
                        onChange={onChange}
                        formtype="select"
                        value={forms.user_type}
                        isError={errors.tag === 'user_type' ? errors.content : ''}
                    >
                        {SideTags.map((item: any, index: any) => (
                            <MenuItem key={index} value={item.tag}>{item.title}</MenuItem>
                        ))}
                    </Forminput>
                    <div className="grid grid-cols-2 gap-4">
                        <Formbutton title="Cancel" type='button' onClick={closeview} className={'!bg-slate-500'} />
                        <Formbutton title="Save" loading={loading} />
                    </div>
                </form>
            </>
    )
}

export default TutorialModal