 
import AdCenter from '~/components/admin/AdCenter'
import CampaignCenter from '~/components/admin/CampaignCenter'
import Logistics from '~/components/admin/Logistics'
import LogisticsPartners from '~/components/admin/LogisticsPartners'
import OrdersCard from '~/components/admin/OrdersCard'
import PriorityCenter from '~/components/admin/PriorityCenter'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { useSearchParams } from 'react-router'
import Imaged from '~/utils/Imaged'

const headers = [
    {
        url: '?',
        tag: null,
        title: 'Ad center'
    },
    {
        url: `?tag=priority_listing`,
        tag: 'priority_listing',
        title: 'Priority listing'
    },

]

const LogisticsPage = () => {
    const router = useNavigate()
    const [searchParams] = useSearchParams()
    const search = searchParams.get('tag')
const [modal, setModal] = useState<number | null>(null);

    const changeActive = (i: string) => {
        router(`${i}`)
    }

    const closeview = () => {
        setModal(null)
    }

    return (
        <>
            {modal === 1 && <ModalLayout closeview={closeview}>
                <div className="bg-white  mx-auto rounded-xl p-4 w-[32rem]">
                    <form className="flex flex-col gap-2 items-start">
                        <Imaged onClick={closeview} src={`/admin/new-log.svg`} width={60} height={60} alt='NSpare' />
                        <div className="font-bold">Add New Logistics Partner</div>
                        <div className="flex items-start gap-2 flex-col w-full">
                            <div className="">Name</div>
                            <div className="w-full">
                                <Forminput placeholder={`Enter logistics partner name`} />
                            </div>
                        </div>
                        <div className="flex items-start gap-2 flex-col w-full">
                            <div className="">Email</div>
                            <div className="w-full">
                                <Forminput placeholder={`Enter email`} />
                            </div>
                        </div>
                        <div className="flex items-start gap-2 flex-col w-full">
                            <div className="">Password</div>
                            <div className="w-full">
                                <Forminput placeholder={`Set password`} />
                            </div>
                        </div>
                        <div className="flex items-start gap-2 flex-col w-full">
                            <div className="">Confirm Password</div>
                            <div className="w-full">
                                <Forminput placeholder={`Confirm password`} />
                            </div>
                        </div>
                        <div className="flex w-full items-center gap-4 justify-between">
                            <button type="button" onClick={closeview} className='w-1/2 py-2 rounded-md border '>cancel</button>
                            <button type="button" onClick={closeview} className='w-1/2 py-2 rounded-md purplebg text-white'>save and send</button>
                        </div>
                    </form>
                </div>
            </ModalLayout>}
            <div className='w-full mt-10'>
                <div className="w-11/12 mx-auto ">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <OrdersCard type={`Total logistics partners`} image={`/admin/users.svg`} num={64} />
                        <OrdersCard type={`Number of orders completed`} image={`/admin/check-circle.svg`} num={124} />
                        <OrdersCard type={`Average success rate`} image={`/admin/check-circle.svg`} num={`9/10 orders`} />
                    </div>

                    <button onClick={() => setModal(1)} className="my-5 w-fit px-4 py-1.5 rounded-md purple bg-[#f9f5ff]">Add new logistics partner</button>

                    <LogisticsPartners />
                    <div className="my-5 w-full">
                        <div className="flex items-center  border w-fit rounded-md">
                            {headers.map((item, i) => (
                                <div onClick={() => changeActive(item.url)} className={`${item.tag === search ? 'purplebg text-white' : ''} px-4 py-2  cursor-pointer`} key={i}>{item.title}</div>
                            ))}
                        </div>
                    </div>

                    {!search &&
                        <CampaignCenter />}

                    {search === headers[1].tag &&
                        <PriorityCenter />}
                </div>
            </div>
        </>
    )
}

export default LogisticsPage





