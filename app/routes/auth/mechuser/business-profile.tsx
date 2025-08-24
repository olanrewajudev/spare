 

import BusinessForms from '~/components/general/BusinessForms'
import { BusinessPageLinks } from '~/services/Apis'
import React from 'react'

export default function MechanicBusinessProfilePage() {
  return (
    <div>
      <BusinessForms tag={BusinessPageLinks[1].tag} />
    </div>
  )
}
