
import React, { useState } from 'react'
import { Navlinks } from './mechutils'
import { SlMenu } from 'react-icons/sl'
import { PiX } from 'react-icons/pi'
import LogoutModal from '../LogoutModal'
import { AccountNavbarLinks, MechActiveBars } from '~/utils/pageUtils'
import { FaArrowLeft } from 'react-icons/fa6'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
import { Link, useLocation } from 'react-router'

const MechNav = () => {
    const { profile } = useSelector((state: RootState) => state.data)
    const {pathname} = useLocation()
    const [active, setActive] = useState(false)
    const [open, setOpen] = useState(false)
    const [open2, setOpen2] = useState(false)
    const ActiveIcon = active ? PiX : SlMenu

    return (
        <div className="">
            {open && <LogoutModal
                closeview={() => setOpen(false)}
            />}
            <div className='flex items-center justify-between w-11/12  mx-auto xl:w-10/12 py-3 '>
                <div className="w-full flex items-center justify-between">
                    <div className="w-fit hidden lg:grid grid-cols-7 gap-4 items-center text-xs md:text-sm">
                        {Navlinks.map((item: any, i: any) => (
                            <Link to={item.path} key={i} className={`${item.path === pathname ? 'mainbg text-white px-3 py-2 rounded-md' : 'text-[#667085]'}`}>
                                <div className="text-xs lg:text-sm">{item.name}</div>
                            </Link>
                        ))}
                        <div className={`px-4 py-2 rounded-lg relative group cursor-pointer`}>
                            Others
                            <div className="absolute z-10 top-8 left-0 bg-white shadow-2xl hidden group-hover:block transition-all rounded-lg min-w-[12rem]">
                                <div className="flex flex-col">
                                    {MechActiveBars.map((item: any, index: any) => (
                                        <Link key={index} to={item.url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
                                    ))}
                                    <Link to={AccountNavbarLinks[0].url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{AccountNavbarLinks[0].title}</Link>
                                    {AccountNavbarLinks.map((item: any, index: any) => (
                                        index > 0 && profile.category === item.tag && <Link to={item.url} key={index} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:hidden"> <ActiveIcon onClick={() => setActive(prev => !prev)} className='cursor-pointer text-2xl' /> </div>
                    <div onClick={() => setOpen(true)} className="w-fit cursor-pointer px-6 py-1.5 rounded-xl border">
                        Logout
                    </div>
                </div>
            </div>
            {!open2 && <div className={`flex flex-col w-11/12 mx-auto ${active ? 'h-[19rem]' : 'h-0'} overflow-hidden transition-all pt-2`}>
                {Navlinks.map((item: any, i: any) => (
                    <Link to={item.path} key={i} onClick={() => setActive(prev => !prev)} className={`${item.path === pathname ? 'mainbg text-white' : 'text-[#667085]'} hover:bg-primary-light px-3 py-2 rounded-md`}>
                        <div className="text-sm lg:text-[1rem]">{item.name}</div>
                    </Link>
                ))}
                <div
                    onClick={() => setOpen2(true)}
                    className={`text-[#667085] px-3 py-2 cursor-pointer rounded-md hover:bg-primary-light`}>
                    Others
                </div>
            </div>}

            {active && open2 && <div className={`flex flex-col gap-3 w-11/12 mx-auto h-fit overflow-hidden lg:hidden transition-all pt-2`}>
                <div
                    onClick={() => setOpen2(false)}
                    className="flex items-center gap-3 cursor-pointer">
                    <FaArrowLeft /> Back
                </div>
                {MechActiveBars.map((item: any, index: any) => (
                    <Link key={index} to={item.url} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>{item.title}</Link>
                ))}
                <Link to={AccountNavbarLinks[0].url} className={`${AccountNavbarLinks[0].url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>
                    <div className="capitalize">{AccountNavbarLinks[0].title}</div>
                </Link>
                {AccountNavbarLinks.map((item: any, i: any) => (
                    i > 0 && profile.category === item.tag && <Link to={item.url} key={i} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>
                        <div className="capitalize">{item.title}</div>
                    </Link>
                ))}
            </div>}
        </div>
    )
}


export default MechNav