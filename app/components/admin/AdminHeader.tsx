


import React, { useState } from 'react'
import { SlMenu } from 'react-icons/sl'
import { AdminHeaders } from './adminUtils'
import LogoutModal from '../LogoutModal'
import { PiX } from 'react-icons/pi'
import Imaged from '~/utils/Imaged'
import { Link, useLocation } from 'react-router'

const AdminHeader = ({ shadow = false }) => {
  const [open, setOpen] = useState(false)
  const [views, setViews] = useState(false)
  const ViewsIcon = views ? PiX : SlMenu


  const {pathname} = useLocation()
  return (
    <>

      {open && <LogoutModal
        closeview={() => setOpen(false)}
      />}
      <div className={`sticky top-0 left-0 w-full bg-white z-20 ${shadow ? 'shadow-xl' : 'border-b'}`}>
        <div className="flex items-center justify-between w-11/12 mx-auto xl:w-10/12 py-3">
          <div className=""> <Link to="/"> <Imaged src="/images/logo.svg" className='size-20' /> </Link> </div>
          <div className="lg:hidden">
            <ViewsIcon onClick={() => setViews(!views)} className='text-2xl cursor-pointer' />
          </div>
          <div className="lg:flex items-center hidden">
            {AdminHeaders.map((item: {title: string, link: string}, index: number) => (
              <Link to={`${item.link}`} key={index}>
                <div className={`text-[1rem] ${pathname === item.link ? 'bg-[#f9f5ff] rounded-md' : ''} font-medium text-zinc-500 py-2 px-4 truncate`}>{item.title}</div>
              </Link>
            ))}
          </div>
          <div className="lg:flex items-center gap-5 hidden">
            <Link to={`/notification`}>
              <Imaged src={`/admin/bell.svg`} className='size-10' />
            </Link>
            <div onClick={() => setOpen(true)} className="font-medium cursor-pointer border py-2 px-4 truncate  rounded-lg">Log out</div>
          </div>
        </div>
        {views && <div className="flex flex-col lg:hidden">
          {AdminHeaders.map((item: {title: string, link: string}, index: number) => (
            <Link onClick={() => setViews(false)} to={`${item.link}`} key={index}>
              <div className={`text-[1rem] ${pathname === item.link ? 'bg-[#f9f5ff] rounded-md' : 'hover:bg-slate-100'} font-medium text-zinc-500 py-2 px-4 truncate`}>{item.title}</div>
            </Link>
          ))}
          <div onClick={() => setOpen(true)} className="font-medium cursor-pointer py-2 mb-2 hover:bg-slate-100 px-4 truncate  rounded-lg">Log out</div>
        </div>}
      </div>
    </>
  )
}

export default AdminHeader