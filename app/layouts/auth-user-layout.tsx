import AdminHeader from '~/components/general/AdminHeader'
import UserNavbar from '~/components/user/UserNavbar'
import React from 'react'
import { Outlet } from 'react-router'

export default function layout() {
  return (
    <div>
        <AdminHeader />
        <UserNavbar />
        <div className="mb-20">
            <Outlet />
        </div>
    </div>
  )
}
