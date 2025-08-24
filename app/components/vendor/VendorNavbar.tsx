

import { AccountNavbarLinks, VendActiveBars, VendorNavbarLinks } from '~/utils/pageUtils'
import { useState } from 'react'
import { PiX } from 'react-icons/pi'
import { SlMenu } from 'react-icons/sl'
import LogoutModal from '../LogoutModal'
import { FaArrowLeft } from 'react-icons/fa6'
import { useSelector } from 'react-redux'
import { Link, useLocation } from 'react-router'
import type { RootState } from '~/lib/store'

export default function VendorNavbar() {
    const {pathname} = useLocation()
    const { profile } = useSelector((state: RootState) => state.data)
    const [active, setActive] = useState(false)
    const [open, setOpen] = useState(false)
    const [open2, setOpen2] = useState(false)
    const ActiveIcon = active ? PiX : SlMenu

    return (
        <div className='border-b'>
            {open && <LogoutModal
                closeview={() => setOpen(false)}
            />}
            <div className="flex items-center justify-between w-11/12 mx-auto lg:w-10/12 py-3.5">
                <div className="lg:hidden"> <ActiveIcon onClick={() => setActive(prev => !prev)} className='cursor-pointer text-2xl' /> </div>
                <div className="hidden lg:flex items-center">
<<<<<<< HEAD
                    {VendorNavbarLinks.map((item, index) => (
                        <Link key={index} to={`${item.url}`} className={`py-2 px-4 rounded-lg capitalize ${item.url === pathname ? 'bg-primary-light font-medium text-primary' : ''}`}>{item.title}</Link>
=======
                    {VendorNavbarLinks.map((item: any, index: any) => (
                        <Link key={index} href={`${item.url}`} className={`py-2 px-4 rounded-lg capitalize ${item.url === pathname ? 'bg-primary-light font-medium text-primary' : ''}`}>{item.title}</Link>
>>>>>>> 002ff94fad77bd7b203168f806cf7d5b62a10be4
                    ))}
                    <div className={`px-4 py-2 rounded-lg relative group cursor-pointer`}>
                        Others
                        <div className="absolute top-8 left-0 bg-white shadow-2xl hidden group-hover:block transition-all rounded-lg min-w-[12rem]">
                            <div className="flex flex-col">
<<<<<<< HEAD
                                {VendActiveBars.map((item, index) => (
                                    <Link key={index} to={item.url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
                                ))}
                                <Link to={AccountNavbarLinks[0].url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{AccountNavbarLinks[0].title}</Link>
                                {AccountNavbarLinks.map((item, index) => (
                                    index > 0 && profile.category === item.tag && <Link to={item.url} key={index} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
=======
                                {VendActiveBars.map((item: any, index: any) => (
                                    <Link key={index} href={item.url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
                                ))}
                                <Link href={AccountNavbarLinks[0].url} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{AccountNavbarLinks[0].title}</Link>
                                {AccountNavbarLinks.map((item: any, index: any) => (
                                    index > 0 && profile.category === item.tag && <Link href={item.url} key={index} className={`py-2.5 transition-all px-4 hover:bg-primary-light hover:text-primary hover:font-medium capitalize`}>{item.title}</Link>
>>>>>>> 002ff94fad77bd7b203168f806cf7d5b62a10be4
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <button onClick={() => setOpen(true)} className="border border-slate-500 rounded-lg py-2 px-5">Log out</button>
            </div>
            {!open2 && <div className={`flex flex-col w-11/12 mx-auto ${active ? 'h-[19rem]' : 'h-0'} overflow-hidden transition-all pt-2`}>
<<<<<<< HEAD
                {VendorNavbarLinks.map((item, i) => (
                    <Link to={item.url} key={i} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085]'} px-3 py-2 rounded-md`}>
=======
                {VendorNavbarLinks.map((item: any, i: any) => (
                    <Link href={item.url} key={i} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085]'} px-3 py-2 rounded-md`}>
>>>>>>> 002ff94fad77bd7b203168f806cf7d5b62a10be4
                        <div className="capitalize">{item.title}</div>
                    </Link>
                ))}
                <div
                    onClick={() => setOpen2(true)}
                    className={`text-[#667085] px-3 py-2 cursor-pointer rounded-md hover:bg-primary-light`}>
                    Others
                </div>
            </div>}
            {active && open2 && <div className={`flex flex-col gap-3 w-11/12 mx-auto h-fit overflow-hidden transition-all pt-2`}>
                <div
                    onClick={() => setOpen2(false)}
                    className="flex items-center gap-3 cursor-pointer">
                    <FaArrowLeft /> Back
                </div>
<<<<<<< HEAD
                {VendActiveBars.map((item, index) => (
                    <Link key={index} to={item.url} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>{item.title}</Link>
=======
                {VendActiveBars.map((item: any, index: any) => (
                    <Link key={index} href={item.url} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>{item.title}</Link>
>>>>>>> 002ff94fad77bd7b203168f806cf7d5b62a10be4
                ))}
                <Link to={AccountNavbarLinks[0].url} className={`${AccountNavbarLinks[0].url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>
                    <div className="capitalize">{AccountNavbarLinks[0].title}</div>
                </Link>
<<<<<<< HEAD
                {AccountNavbarLinks.map((item, i) => (
                    i > 0 && profile.category === item.tag && <Link to={item.url} key={i} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>
=======
                {AccountNavbarLinks.map((item: any, i: any) => (
                    i > 0 && profile.category === item.tag && <Link href={item.url} key={i} className={`${item.url === pathname ? 'bg-primary text-white' : 'text-[#667085] hover:bg-primary-light'} px-3 py-2 rounded-md`}>
>>>>>>> 002ff94fad77bd7b203168f806cf7d5b62a10be4
                        <div className="capitalize">{item.title}</div>
                    </Link>
                ))}
            </div>}
        </div>
    )
}
