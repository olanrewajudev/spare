import AdminHeader from '~/components/general/AdminHeader'
import VendorNavbar from '~/components/vendor/VendorNavbar'
import React from 'react'

export default function layout({children}: {children: React.ReactNode}) {
    return (
        <div>
           <AdminHeader />
         <VendorNavbar/>
            <div className="mb-20">
                {children}
            </div>
        </div>
    )
}