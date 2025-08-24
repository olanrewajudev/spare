
import Imaged from '~/utils/Imaged'
import { HomeHeader } from '~/utils/pageUtils'
import React, { useState } from 'react'
import { PiX } from 'react-icons/pi'
import { SlBell, SlMenu, SlSettings } from 'react-icons/sl'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { Link } from 'react-router'

export default function MechHeader({ shadow = true }) {
    const [active, setActive] = useState(false)
    const HdIcon = active ? PiX : SlMenu
const {profile} = useSelector((state: RootState) => state.data)
    
    const handleClose = () => {
        setActive(false)
    }
    return (
        <div className={`sticky top-0 left-0 w-full bg-white z-20 ${shadow ? 'shadow-xl' : 'border-b'}`}>
            <div className="flex items-center justify-between w-11/12 mx-auto xl:w-10/12 py-3">
                <div className=""> <Link onClick={handleClose} to="/"> <Imaged src="/images/logo.svg" alt="NSpare" width={150} height={100} /> </Link> </div>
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
                <div className="lg:flex hidden items-center gap-8">
                    <div className="lg:flex items-center  gap-6 hidden">
                        <Link onClick={handleClose} to={`/notification`} className='flex items-center gap-5'>
                            <SlBell className='text-xl' />
                        </Link>
                        <Link onClick={handleClose} to={`/mechuser/settings`} className='flex items-center gap-5'>
                        <SlSettings className='text-primary text-xl' />
                        </Link>
                    </div>
                    <Link onClick={handleClose} to={`/signup`} className=' items-center gap-3 hidden lg:flex'>
                        <div className="size-10 relative">
                        <Imaged src={`${profile?.profile_image  ?? '/mechuser/ic11.svg'}`}className='object-cover rounded-full' />
                        </div>
                        <div className="text-[#667085] font-semibold text-[1rem] leading-snug tracking-wider">{profile?.username ?? 'Default'}</div>
                    </Link>
                </div>
            </div>
            <div className={`${active ? 'h-[25rem]' : 'h-0'} lg:hidden transition-all overflow-hidden`}>
                <div className="flex flex-col">
                    {HomeHeader.map((item: any, index: any) => (
                        <Link onClick={handleClose} to={`${item.link}`} key={index}>
                            <div className="font-medium text-zinc-500 py-2 px-4 truncate">{item.title}</div>
                        </Link>
                    ))}
                    <Link onClick={handleClose} to={`/notification`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Notification</div>
                    </Link>
                    <Link onClick={handleClose} to={`/login`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Log in</div>
                    </Link>
                    <Link onClick={handleClose} to={`/signup`}>
                        <div className="font-medium text-zinc-500 py-3 px-4 truncate">Sign up</div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
