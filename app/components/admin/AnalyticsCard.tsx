import React from 'react'
import Imaged from '~/utils/Imaged'

type componentProps = {
    image?: string 
    number?: number 
    chevron?: boolean 
    title?: string
    border?: boolean 
    drop?: boolean 
    width?: number | string
    height?: number | string
}

const AnalyticsCard = ({ image, number, chevron = false, title, border = true, drop = true, width, height }: componentProps) => {
    return (
        <div className={`lg:w-72 h-52 w-full rounded-sm ${border ? 'border ' : 'lg:w-68'}`}>
            <div className="w-11/12 mx-auto py-2 flex items-start gap-4 flex-col">
                <div className="flex items-center w-full justify-between">
                    <div className="text-[.8rem]">{title}</div>
                    {chevron && <Imaged src={`/admin/chevron-down.svg`} className='size-10' />}
                    {drop && <Imaged src={`/admin/Dropdown.svg`} className='size-10' />}
                </div>
                <Imaged src={image} style={{ width, height }} />
                <div className="font-bold text-[1.5rem]">{number}</div>
                <div className="text-[.9rem]">since Jan 2024</div>
            </div>
        </div>
    )
}

export default AnalyticsCard