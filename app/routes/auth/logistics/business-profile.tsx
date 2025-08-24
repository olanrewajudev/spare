import BusinessForms from '~/components/general/BusinessForms'
import { BusinessPageLinks } from '~/services/Apis'
import React from 'react'

export default function LogisticsBusinessProfile() {
  return (
    <div>
      <BusinessForms tag={BusinessPageLinks[3].tag} />
      </div>
  )
}
