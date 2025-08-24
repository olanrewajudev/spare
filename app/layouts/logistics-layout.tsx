import AdminHeader from '~/components/general/AdminHeader'
import LogisticsNavbar from '~/components/logistics/LogisticsNavbar'
import React from 'react'

export default function layout({ children }: {children: React.ReactNode }) {
    return (
        <div>
            <AdminHeader />
            <LogisticsNavbar />
            <div className="mb-20">
                {children}
            </div>
        </div>
    )
}