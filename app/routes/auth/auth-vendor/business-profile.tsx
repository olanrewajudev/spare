import BusinessForms from '~/components/general/BusinessForms'
import { BusinessPageLinks } from '~/services/Apis'
import React from 'react'

export default function AuthMechanicBusinessProfilePage() {
  return (
    <div>
      <BusinessForms tag={BusinessPageLinks[0].tag} />
      </div>
  )
}
