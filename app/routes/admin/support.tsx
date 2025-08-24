 
import AdminSubscription from '~/components/admin/AdminSubscription'
import ManageTutorials from '~/components/admin/ManageTutorials'
import SupportDisputes from '~/components/admin/SupportDisputes'
import SupportFAQs from '~/components/admin/SupportFAQs'
import SupportReviews from '~/components/admin/SupportReviews'
import Supports from '~/components/admin/Supports'
import InputDiv from '~/components/ads/InputDiv'
import Forminput from '~/utils/Forminput'
import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import Imaged from '~/utils/Imaged'


const items = [
    {
        title:'Subscriptions',
    },
    {
        title:'FAQs',
    },
    {
        title:'Support'
    },
    {
        title:'Reviews'
    },
    {
        title:'Dispute'
    },
    {
        title:'Tutorials'
    },
    
]

const SupportPage = () => {
    const [searchParams] = useSearchParams()
    const search = searchParams.get('tabs')
    const router = useNavigate()
    const [active,setActive] = useState(search ?? items[0].title)

    const selectName = (i: React.SetStateAction<string>) => {
        setActive(i)
        router(`?tabs=${i}`)
      }
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 lg:w-10/12 mx-auto">
                <div className="flex items-center w-full justify-between">
                    <div className="">Notification center</div>
                    <div className="flex items-center gap-2">
                        <Imaged src={`/admin/toggle.svg`} className='cursor-pointer' width={36} height={20} alt='NSpare' />
                        <div className="">Deactivate notifications</div>
                    </div>
                </div>

                <hr className='my-10' />
                <div className="w-11/12 lg:w-[70%]">
                    <div className="w-full items-center flex justify-between">
                        <div className="">Notification type</div>
                        <div className="w-1/2">
                            <InputDiv placeholder='Order notification' />
                        </div>
                    </div>
                </div>
                <hr className='my-10' />
                <div className="w-11/12 lg:w-[70%]">
                    <div className="w-full items-center flex justify-between">
                        <div className="">Send notification to</div>
                        <div className="w-1/2">
                            <InputDiv placeholder={'Vehicle owner'} />
                        </div>
                    </div>
                </div>
                <hr className='my-10' />
                <div className="w-11/12 lg:w-[70%]">
                    <div className="w-full items-center flex justify-between">
                        <div className="">Exact name of recipient</div>
                        <div className="w-1/2">
                            <Forminput title={'Darasimi Michael'} />
                        </div>
                    </div>
                </div>
                <hr className='my-10' />
                <div className="w-full items-start flex-col gap-3 lg:flex-row flex justify-between">
                    <div className="">Exact name of recipient</div>
                    <div className="lg:w-[65%] w-full ">
                        <Forminput placeholder={`Write notification here...`} formtype='textarea' title={'Darasimi Michael'} />
                        <div className="flex items-center gap-3">
                            <button className='px-4 py-1.5 rounded-md border'>Cancel</button>
                            <button className='px-4 py-1.5 rounded-md bg-[#7F56D9] text-white'>Submit</button>
                        </div>
                    </div>
                </div>
                <div className="flex items-center flex-wrap gap-3 md:gap-0 w-fit my-10 rounded-md">
                    {items.map((item, i) => (
                        <div key={i} onClick={()=> selectName(item.title)} className={`${active === item.title ? 'bg-[#7F56D9] text-white':''} px-3 py-2 ${i === 0 ? 'rounded-tl-md rounded-bl-md' : ''} ${i === items.length - 1 ? 'rounded-tr-md rounded-br-md' : ''} ${i !== items.length -1 ?'border-r':''} cursor-pointer border`}>{item.title}</div>

                    ))}
                </div>
           {active === items[0].title && <AdminSubscription />}
           {active === items[1].title && <SupportFAQs/>}
           {active === items[2].title && <Supports/>}
           {active === items[3].title && <SupportReviews/>}
           {active === items[4].title && <SupportDisputes/>}
           {active === items[5].title && <ManageTutorials/>}
            </div>
        </div>
    )
}

export default SupportPage