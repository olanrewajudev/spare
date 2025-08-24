import AdminHeader from '~/components/general/AdminHeader'
import Header from '~/components/general/Header'
import TowingNavbar from '~/components/towing/TowingNavbar'
import React from 'react'

export default function layout({children}: {children: React.ReactNode}) {
    return (
        <div>
           <AdminHeader />
            <TowingNavbar/>
            <div className="mb-20">
                {children}
            </div>
        </div>
    )
}