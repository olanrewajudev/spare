import ModalLayout from '~/utils/ModalLayout'
import React from 'react'
import Imaged from '~/utils/Imaged'

type componentProps = {
  closeview: () => void
}

const SupportDisputeModal = ({closeview}: componentProps) => {
  return (
    <ModalLayout closeview={closeview}>
      <div className="lg:w-[32rem] bg-white  mx-auto rounded-xl p-4">
      <form className="flex flex-col gap-2 items-start">
        <Imaged onClick={closeview} src={`/admin/disputeicon.svg`} className='size-10' />
        <div className="my-3 flex items-start justify-between w-full">
          <div className="">Dispute - Service Cancellation</div>
          <div className="flex items-center gap-2 rounded-full py-1 px-3 bg-orange-200">
            <div className="bg-orange-600 w-2 h-2 rounded-full"></div>
            <div className="text-[.7rem] text-orange-400">in progress</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="mechcol">Ticket ID: 0290401485</div>
          <div className="mechcol">| Status: </div>
          <div className="w-24 px-3  h-8 flex border rounded-xl items-center gap-2">
            <input type='text' className='outline-none  w-2/3 h-full text-[.7rem]' value={`open`} />
            <Imaged src={`/admin/chevron-down.svg`} className='size-10' />
          </div>
        </div>
        <div className="flex my-3 items-center gap-4 w-full">
          <Imaged src={`/admin/disputeimg.svg`} className='size-10' />
          <div className="">Autotech Solutions</div>
          <div className="">| 03 Jan 2024</div>
        </div>
        <div className="">Description</div>
          <div className="rounded-xl border p-2">
            <div className="">Your new project has been created. Invite colleagues to collaborate on this project.</div>
          </div>

          <div className="flex items-center gap-3 mt-14 ">
            <div className="w-6 h-1 bg-[#B42318]"></div>
            <button className="text-[#B42318] text-[.9rem]  ">Delete Dispute Entry</button>
          </div>
      

        <div className="flex w-full items-center gap-4 mt-5 justify-between">
          <button onClick={closeview} className='w-1/2 py-2 rounded-md border '>Cancel</button>
          <button onClick={closeview} className='w-1/2 py-2 rounded-md purplebg text-white'>Edit</button>
        </div>
      </form>
    </div>
    </ModalLayout>
  )
}

export default SupportDisputeModal