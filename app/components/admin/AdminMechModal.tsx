import { Apis, patchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, MechanicAccountTypes, SiteName } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { MenuItem } from '@mui/material'
import moment from 'moment'
import React, { useState } from 'react'
import { CiCalendar, CiCamera, CiClock1, CiPassport1 } from 'react-icons/ci'
import { toast } from 'sonner'
import type { businessFormProps, businessOptionFormProps } from 'global'

const WeekDays = [
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
]

type componentProps = {
    itemData: businessOptionFormProps
    closeview: () => void 
    refetch: () => void 
    btypes: string[]
}


function AdminMechModal({ closeview, itemData, btypes, refetch }: componentProps) {
    const [screen, setScreen] = useState(1)
    const [forms, setForms] = useState(itemData.status)
    const [errors, setErrors] = useState('')
    const [loading, setLoading] = useState(false)
    const [views, setViews] = useState(false)

    async function HandleSubmission() {
        if (!forms) return setErrors('Provide a valid account status')
        try {
            setLoading(true)
            await patchUrl(`${Apis.mechanics.update}${itemData.id}/change-status/`, { status: forms })
            toast.success('Account updated successfully')
            closeview()
            setScreen(1)
            return refetch()
        } catch (error) {
            toast.error(CatchError(error))
        } finally {
            setLoading(false)
        }
    }
    return (
        <div>
            {screen === 1 && <div>
                <div className="flex gap-3 mb-5">
                    <div className="relative size-16"> <Imaged src={itemData.profile_image} className="object-cover rounded-full" /> </div>
                    <div className="">
                        <div className="text-2xl font-bold">{itemData.name}</div>
                        <div className="">Open @ <span className="font-bold text-primary">{itemData.open_time}</span> - Close @ <span className="font-bold text-primary">{itemData.close_time}</span></div>
                        <div className="">{itemData.address}, {itemData.state}</div>
                    </div>
                </div>
                {!views && <>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Phone Number(s)</div>
                        <div className="font-bold text-lg text-primary">{itemData?.phone_numbers?.join(', ') ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">nin</div>
                        <div className="font-bold text-lg text-primary">{itemData?.nin_number ?? 'Nil'}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="uppercase">Business Type</div>
                        <div className="font-bold text-lg text-primary">{itemData?.business_type === 'All' ? <div>{btypes?.join(', ')}</div> : itemData?.business_type}</div>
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
                    <div className="flex items-center gap-2 mt-5"> <CiCalendar className='text-primary' /> Working Day</div>
                    <div className="flex items-center gap-3 mb-5 flex-wrap">
                        <div className={`${itemData.work_days?.includes('All') ? 'bg-primary text-white' : 'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`}>All</div>
                        {WeekDays.map((item: any, index: any) => (
                            <div className={`
                                ${itemData.work_days?.includes('All') ? 'bg-primary text-white' : itemData.work_days?.includes(item) ?
                                    'bg-primary text-white' :
                                    'bg-slate-200/70'} py-3 px-4 text-sm rounded-lg cursor-pointer capitalize`} key={index}>{item}</div>
                        ))}
                    </div>
                    <div className="mb-5">
                        <div onClick={() => setViews(prev => !prev)} className="cursor-pointer text-primary border w-fit border-slate-300 py-2.5 px-4 rounded-md text-sm font-medium hover:bg-primary hover:text-white transition-all flex items-center gap-2"> <CiCamera className="text-2xl" /> View all Documents</div>
                    </div>
                    <div className=" whitespace-pre-wrap text-sm">{itemData.description}</div>
                    <div className="overflow-x-auto scrollsdown my-5">
                        <div className="flex items-center gap-2 w-fit">
                            {itemData.supporting_images?.map((ele: string, index: number) => (
                                <div key={index} className="relative size-[10rem]">
                                    <Imaged src={ele} className="object-cover rounded-md" key={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                </>}
                {views && <>
                    <div className="">
                        <div className="mb-5">
                            <div onClick={() => setViews(prev => !prev)} className="cursor-pointer text-primary border w-fit border-slate-300 py-2.5 px-4 rounded-md text-sm font-medium hover:bg-primary hover:text-white transition-all flex items-center gap-2"> <CiPassport1 className="text-2xl" /> View Informations</div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div className="mb-5">
                                    <div className="">Cac Document</div>
                                    <div className="relative"><Imaged src={itemData?.cac_documennt} style={{ width: '100%', maxWidth: '32rem', height: '20rem', objectFit: 'cover' }} /></div>
                                </div>
                                <div className="mb-5">
                                    <div className="">Driver's License</div>
                                    <div className="relative"><Imaged src={itemData?.driver_license || ''} style={{ width: '100%', maxWidth: '32rem', height: '20rem', objectFit: 'cover' }} /></div>
                                </div>
                                <div className="mb-5">
                                    <div className="">Training Certificate</div>
                                    <div className="relative"><Imaged src={itemData?.training_cert || ''} style={{ width: '100%', maxWidth: '32rem', height: '20rem', objectFit: 'cover' }} /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>}
                <div className="flex items-center justify-end">
                    <Formbutton onClick={() => setScreen(prev => prev + 1)} title="Update account status" />
                </div>
            </div>}

            {screen === 2 && <div>
                <div className="">
                    <Forminput
                        value={forms}
                        name=""
                        content="Account Status"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForms(e.target.value)}
                        isError={errors && errors}
                        formtype="select">
                        {MechanicAccountTypes.map((ele, index) => (
                            <MenuItem key={index} value={ele.value}>{ele.title}</MenuItem>
                        ))}
                    </Forminput>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <Formbutton title="Back" onClick={() => setScreen(prev => prev - 1)} className={'bg-zinc-400'} />
                        <Formbutton title="Submit" onClick={HandleSubmission} loading={loading} />
                    </div>
                </div>
            </div>}
        </div>
    )
}

export default AdminMechModal