import Imaged from '~/utils/Imaged'

type componentProps = {
    images: false
    buttons: false
    onClick?: () => void
    data: {
        vehicle_make: string
        vehicle_model: string
        vehicle_year: string
        car_issue: string
        service_address: string
        service_data: {
            category: string
        }
        car_owner: {
            full_name: string
            profile_image: string
            phone_number: string
        }
    }
}

const CarRequests = ({ images = false, buttons = false, onClick, data }: componentProps) => {
    return (
        <div className={`flex items-start flex-col ${buttons && 'gap-6'} `}>
            <div className="flex w-full items-start justify-between" >
                <div
                    onClick={() => buttons ? console.log(data) : null}
                    className="flex items-start gap-2 cursor-pointer">
                    <div>
                        <div className="relative size-12">
                            <Imaged src={`${data?.car_owner?.profile_image ?? '/'}`}className="object-cover rounded-full" />
                        </div>
                    </div>
                    <div className={`flex text-xs items-left ${images ? 'gap-3' : 'gap-3'} flex-col text-sm`}>
                        <div className="">
                            <div className="grid grid-cols-5 items-center">
                                <div className="truncate col-span-3">{data?.car_owner?.full_name}</div>
                                {images ? <div className="flex items-center gap-2 col-span-2">
                                    <Imaged src={`/mechuser/check-big.svg`} className='cursor-pointer' width={42} height={40} />
                                    <Imaged src={`/mechuser/cancel-big.svg`} className='cursor-pointer' width={40} height={40} />
                                </div> :
                                    <div className="flex items-center gap-2 col-span-2">
                                        <Imaged src={`/mechuser/frame1.svg`} className='cursor-pointer' width={35} height={35} />
                                        <Imaged src={`/mechuser/frame2.svg`} className='cursor-pointer' width={35} height={35} />
                                        <Imaged src={`/mechuser/frame3.svg`} className='cursor-pointer' width={35} height={35} />
                                    </div>}
                            </div>
                            <div className="truncate">{data?.car_owner?.phone_number}</div>
                        </div>
                        <div className="text-slate-500 text-xs truncate">{data?.service_address}</div>
                    </div>
                </div>
            </div>
            <div className="flex items-center text-xs gap-3 justify-between">
                <div className="px-3 py-1 rounded-full bg-[#f2f4f7]">{data?.service_data?.category ?? data?.car_issue}</div>
                <div className="w-2 h-2 self-center rounded-full bg-[#98a2b3]"></div>
                <div className="truncate">{data?.vehicle_make} {data?.vehicle_model} {data?.vehicle_year}</div>
            </div>

            {buttons &&
                <div className="lg:flex items-center grid grid-cols-2 gap-3 ">
                    <button onClick={onClick} className='px-4 py-2 rounded-xl text-white mainbg text-[.9rem]'>Confirm appointment</button>
                    <button className='px-4 py-2 rounded-xl text-[.9rem] bg-[#f2f4f7] border'>Decline request</button>
                    <button className='px-4 py-2 rounded-xl text-[.9rem] border'>Reschedule</button>
                </div>
            }
        </div>


    )
}

export default CarRequests