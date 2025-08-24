import React, { Suspense } from 'react'
import GetInTouch from '~/components/general/GetInTouch'

export default function ContactUsPage() {
 return (
    <div>
      <Suspense>
        <GetInTouch />
      </Suspense>
    </div>
  )
}
