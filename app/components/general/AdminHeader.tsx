
import { HomeHeader } from '~/utils/pageUtils'
import React, { useState } from 'react'
import { SlMenu } from 'react-icons/sl'
import { IoNotificationsOutline } from "react-icons/io5"
import Imaged from '~/utils/Imaged'
import { PiX } from 'react-icons/pi'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import type { RootState } from '~/lib/store'

export default function AdminHeader() {
    const [active, setActive] = useState(false)
    const HdIcon = active ? PiX : SlMenu
    const {profile} = useSelector((state: RootState) => state.data)


    const handleClose = () => {
        setActive(false)
    }
    return (
        <div className={`sticky top-0 left-0 w-full bg-white z-20 border-b`}>
            <div className="flex items-center justify-between w-11/12 mx-auto xl:w-10/12 py-3">
                <div className=""> <Link onClick={handleClose} to="/"> <Imaged src="/images/logo.svg" className='size-20 object-contain' /> </Link> </div>
                <div className="lg:hidden">
                    <HdIcon
                        onClick={() => setActive(prev => !prev)}
                        className='text-3xl cursor-pointer' />
                </div>
                <div className="lg:flex items-center hidden">
                    {HomeHeader.map((item: any, index: any) => (
                        <Link onClick={handleClose} to={`${item.link}`} key={index}>
                            <div className="font-medium text-zinc-500 py-2 px-4 truncate">{item.title}</div>
                        </Link>
                    ))}
                </div>
                <div className="lg:flex items-center gap-3 hidden">
                    <Link onClick={handleClose} to={`/notification`}>
                        <div className=' text-2xl text-primary cursor-pointer'>
                            <IoNotificationsOutline />
                        </div>
                    </Link>
                    <div onClick={handleClose} className='flex items-center gap-2'>
                        <div className="relative size-12">
                        <Imaged src={`${profile?.profile_image ?? "/authtowing/img2.svg"}`} className="rounded-full object-cover" />
                        </div>
                        <div>{profile?.username ?? 'Default'}</div>
                    </div>
                </div>
            </div>
            <div className={`${active ? profile?.id ? 'h-[20rem]' : 'h-[25rem]' : 'h-0'} lg:hidden transition-all overflow-hidden`}>
                <div className="flex flex-col">
                    {HomeHeader.map((item: any, index: any) => (
                        <Link onClick={handleClose} to={`${item.link}`} key={index}>
                            <div className="font-medium text-zinc-500 py-2 px-4 truncate">{item.title}</div>
                        </Link>
                    ))}
                    {profile?.id && <>
                        <Link onClick={handleClose} to={`/notification`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Notification</div>
                    </Link>
                    </>}
                    {!profile?.id && <>
                        <Link onClick={handleClose} to={`/login`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Log in</div>
                    </Link>
                    <Link onClick={handleClose} to={`/signup`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Sign up</div>
                    </Link>
                    </>}
                </div>
            </div>
        </div>
    )
}
