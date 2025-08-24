


import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { MenuItem } from '@mui/material'
import moment from 'moment'
import React, { useState } from 'react'
import { CiCalendar } from 'react-icons/ci'
import { toast } from 'sonner'
import type { businessFormProps, businessOptionFormProps } from 'global'

const WeekDays = [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
]

const AccountTypes = [
    { value: "PENDING", title: "PENDING" },
    // {value: "FAILED", title: "FAILED"},
    // {value: "PASSED", title: "PASSED"},
    { value: "LICENSED", title: "LICENSED" },
    { value: "SUSPENDED", title: "SUSPENDED" },
    { value: "Rejected", title: "REJECTED" },
    // {value: "EXPIRED", title: "EXPIRED"},
]

type componentProps = {
    closeview: () => void
    refetch: () => void
    itemData: businessOptionFormProps
}

function AdminLogisticsModal({ closeview, itemData, refetch }: componentProps) {
    const [screen, setScreen] = useState(1)
    const [forms, setForms] = useState(itemData.status)
    const [errors, setErrors] = useState('')
    const [loading, setLoading] = useState(false)

    async function HandleSubmission() {
        if (!forms) return setErrors('Provide a valid account status')
        toast.error("Not available")
        // try {
        //     if (forms === AccountTypes[0].value) return toast.error(`Cannot validate an account as ${AccountTypes[0].title}`)
        //     setLoading(true)
        //     if (forms === AccountTypes[1].value) {
        //         await postUrl(`${Apis.logistics.profile}${itemData.id}/activate/`)
        //         toast.success('Account activated successfully')
        //         closeview()
        //         setScreen(1)
        //         return refetch()
        //     }
        //     if (forms === AccountTypes[2].value) {
        //         await postUrl(`${Apis.logistics.profile}${itemData.id}/suspend/`)
        //         toast.success('Account suspended successfully')
        //         closeview()
        //         setScreen(1)
        //         return refetch()
        //     }
        //     if (forms === AccountTypes[3].value) {
        //         await postUrl(`${Apis.logistics.profile}${itemData.id}/reject/`)
        //         toast.success('Account rejected successfully')
        //         closeview()
        //         setScreen(1)
        //         return refetch()
        //     }
        // } catch (error) {
        //     toast.error(CatchError(error))
        // } finally {
        //     setLoading(false)
        // }
    }
    return (
        <div>
            <ModalLayout closeview={closeview}>
                {screen === 1 && <div className="lg:max-w-[90%] rounded-xl bg-white p-8 mx-auto items-center justify-center ">
                    <div className="flex gap-3 mb-5">
                        <div className="relative size-16"> <Imaged src={itemData.profile_image} className="object-cover rounded-full" /> </div>
                        <div className="">
                            <div className="text-2xl font-bold">{itemData.name}</div>
                            <div className="">Open @ <span className="font-bold text-primary">{itemData.open_time}</span> - Close @ <span className="font-bold text-primary">{itemData.close_time}</span></div>
                            <div className="">{itemData.address}, {itemData.state}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Phone Number(s)</div>
                        <div className="font-bold text-lg text-primary">{itemData?.phone_numbers?.join(', ') ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">cac</div>
                        <div className="font-bold text-lg text-primary">{itemData?.cac_document ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">nin</div>
                        <div className="font-bold text-lg text-primary">{itemData?.nin_number ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Business Type</div>
                        <div className="font-bold text-lg text-primary">{itemData?.business_type}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Account Status</div>
                        <div className="font-bold text-lg text-primary">{itemData?.status ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Profile Completed</div>
                        <div className="font-bold text-lg text-primary">{itemData?.profile_completed ? 'YES' : 'NO'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Registered on</div>
                        <div className="font-bold text-lg text-primary">{moment(itemData?.created_at).format('DD MMM YYYY hh:mm A')}</div>
                    </div>
                    <div className="flex items-center gap-2 mt-5"> <CiCalendar className='text-primary' /> Working Day/Hours</div>
                    <div className="flex items-center gap-3 mb-5 flex-wrap">
                        <div className={`${itemData.work_days?.includes('All') ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`}>All</div>
                        {WeekDays.map((item: any, index: any) => (
                            <div className={`
                                ${itemData.work_days?.includes('All') ? 'bg-primary text-white' : itemData.work_days?.includes(item) ?
                                    'bg-primary text-white' :
                                    'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`} key={index}>{item}</div>
                        ))}
                    </div>
                    <div className="">{itemData.description}</div>
                    <div className="overflow-x-auto scrollsdown my-5">
                        <div className="flex items-center gap-2 w-fit">
                            {itemData.supporting_images?.map((ele: string, index: number) => (
                                <div key={index} className="relative size-[10rem]">
                                    <Imaged src={ele} className="object-cover rounded-md" key={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center justify-end">
                        <Formbutton onClick={() => setScreen(prev => prev + 1)} title="Update account status" />
                    </div>
                </div>}

                {screen === 2 && <div className="w-[32rem] rounded-xl bg-white p-8 mx-auto items-center justify-center ">
                    <div className="">
                        <Forminput
                            value={forms}
                            name=""
                            content="Account Status"
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForms(e.target.value)}
                            isError={errors && errors}
                            formtype="select">
                            {AccountTypes.map((ele, index) => (
                                <MenuItem key={index} value={ele.value}>{ele.title}</MenuItem>
                            ))}
                        </Forminput>
                        <div className="mt-5 grid grid-cols-2 gap-3">
                            <Formbutton title="Back" onClick={() => setScreen(prev => prev - 1)} className={'bg-zinc-400'} />
                            <Formbutton title="Submit" onClick={HandleSubmission} loading={loading} />
                        </div>
                    </div>
                </div>}
            </ModalLayout>
        </div>
    )
}

export default AdminLogisticsModal