
import ModalLayout from '~/utils/ModalLayout'
import React from 'react'
import { FaXmark } from 'react-icons/fa6'
import { FiLoader } from 'react-icons/fi'
import { IoIosArrowDown } from 'react-icons/io'



export default function UpdateStatusModal({ closeview }: {closeview: () => void}) {

    return (
        <ModalLayout closeview={closeview}>
            <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl p-5">
                <div className='flex justify-between text-zinc-700 text-xl items-center pb-2 border-b-2 border-zinc-200'>
                    <div className=' font-bold '>Update delivery status</div>
                    <div className="w-fit cursor-pointer" onClick={() => closeview()}> <FaXmark /> </div>
                </div>
                <div className='flex flex-col gap-1 mt-7'>
                    <div className='text-zinc-600 font-medium'>Change status</div>
                    <div className='flex justify-between items-center w-full px-3 py-2.5 border border-[#d6bbfb] rounded-lg truncate '>
                        <span className='font-medium'>Choose option</span>
                        <IoIosArrowDown />
                    </div>
                </div>
                <div className='flex justify-between mt-7 gap-4 items-center'>
                    <div className='capitalize font-medium'>Current status:</div>
                    <div className='py-1.5 px-4 border border-black rounded-lg'>
                        <div className='flex gap-1 items-center capitalize font-medium rounded-full py-1 px-2 text-xs w-fit bg-[#FFFAEB] text-orange-700'>
                            <FiLoader />
                            <div>processing</div>
                        </div>
                    </div>
                </div>
                <button className='py-5 px-2 rounded-lg bg-primary w-full mt-10 text-white font-medium'>Save changes</button>
            </div>
        </ModalLayout>
    )
}