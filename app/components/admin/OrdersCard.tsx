import React from 'react'
import Imaged from '~/utils/Imaged'

type componentProps = {
    image: string 
    num: number | string
    type: string
}

const OrdersCard = ({ image, num, type }: componentProps) => {
    return (
        <div className='rounded-md px-4 py-8 border'>
            <div className="flex items-start gap-5 flex-col w-full">
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                        <Imaged src={image} className='size-8' />
                        <div className="">{type}</div>
                    </div>
                    <Imaged src={'/admin/Dropdown.svg'} className='size-8' />
                </div>
                <div className="text-[1.5rem] font-bold">{num}</div>
                {/* <div className="">since Jan 2024</div> */}
            </div>
        </div>
    )
}

export default OrdersCard