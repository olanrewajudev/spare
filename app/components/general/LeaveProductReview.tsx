

import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, CookieName, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import LoginModal from '~/utils/LoginModal'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import Cookies from 'js-cookie'
import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa6'
import { isExpired } from 'react-jwt'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'

type componentProps = {
    slug: string 
    refetch: () => void
}


function LeaveProductReview({slug, refetch}: componentProps) {
    const { profile } = useSelector((state: RootState) => state.data)
    const [opened, { open, close }] = useDisclosure(false);
    const [logs, logsModal] = useDisclosure(false);
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [forms, setForms] = useState({
        "review": "",
        "rating": 0,
    })

    async function HandleReviewSubmission(e: any) {
        e.preventDefault()
        if (forms.rating < 1) return setErrors({ tag: 'rating', content: 'Provide at least 1 star rating' })
        if (!forms.review) return setErrors({ tag: 'review', content: 'Tell us more about your review' })
        setErrors({ tag: '', content: '' })
        const formData = {
            review: forms.review,
            rating: forms.rating,
        }

        setLoading(true)
        try {
            await postUrl(`${Apis.marketplace.spare_parts}${slug}/review/`, formData)
            Swals('Request Successful', `Thank you for your review.`, 'success')
            close()
            setForms({
                "review": "",
                "rating": 0,
            })
            refetch()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    function OpenModal() {
        const token = Cookies.get(CookieName)
        if (!token) return logsModal.open()
        const exp = isExpired(token)
        if (exp) return logsModal.open()
        open()
    }
    
    function reviewAction() {
        open()
    }


    return (
        <div>

            <Modal opened={logs} onClose={logsModal.close} withCloseButton={false}>
                <div>
                    <LoginModal closeview={logsModal.close} reviewAction={reviewAction} />
                </div>
            </Modal>
            <Modal opened={opened} onClose={close}>
                <div>
                    <form onSubmit={HandleReviewSubmission}>
                        <div className="mb-2 text-lg font-bold">Reviews</div>
                        <div className="flex items-center mb-6 gap-2">
                            <div>
                                <div className="relative size-14">
                                    <Imaged src={profile?.profile_image || ''} className="rounded-full" />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                                <div>
                                    <div className="flex items-center">
                                        <div className="text-sm font-semibold">{profile?.first_name} {profile?.last_name}</div>
                                        <div className="flex items-center gap-1 ml-3">
                                            {new Array(5).fill(0).map((item: any, i: any) => (
                                                <FaStar key={i} onClick={() => setForms({ ...forms, rating: i + 1 })} className={` text-lg hover:scale-125 transition-all cursor-pointer ${forms.rating >= i + 1 ? 'text-orange-500 scale-125' : 'text-slate-500'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    {errors.tag === 'rating' ? <div className="text-red-600 text-sm">{errors.content}</div> : ''}
                                </div>
                                <div className="bg-[#EFF8FF] text-xs py-1.5 px-3 rounded-full truncate">Select your rating</div>
                            </div>
                        </div>
                        <Forminput name="review" value={forms.review} onChange={(e?: any) => setForms({ ...forms, review: e.target.value })} isError={errors.tag === 'review' ? errors.content : ''} formtype="textarea" placeholder={'Tell us more about your rating'} height="h-[6rem]" />
                        <div className="mt-6">
                            <Formbutton loading={loading} title="Submit" className={"!py-3"} />
                        </div>
                    </form>
                </div>
            </Modal>
            <div className="flex items-center justify-between flex-wrap mb-10">
                <h1 className='font-semibold mb-3'>Reviews</h1>
                <Formbutton title="Leave a review" onClick={OpenModal} className={'!text-xs !py-1.5 !px-2'} />
            </div>
        </div>
    )
}

export default LeaveProductReview