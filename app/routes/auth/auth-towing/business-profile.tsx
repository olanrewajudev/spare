
import React from 'react'
import BusinessForms from '~/components/general/BusinessForms'
import { BusinessPageLinks } from '~/services/Apis'

export default function TowingBusinessProfilePage() {
  return (
    <div>
      <BusinessForms tag={BusinessPageLinks[2].tag} />
      </div>
  )
}
