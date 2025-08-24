

import Imaged from '~/utils/Imaged';

type componentProps = {
    tyre: boolean 
    active: string 
    desc: string 
    setScreen: (value: number) => void
}

const AdsServices = ({tyre=true, active='active',desc,setScreen}: componentProps) => {

    const backgroundStyle = {
        backgroundImage: 'url(/mechuser/bgimg.svg)',
        backgroundSize: 'cover',
        width: '100%',
        height: '110px',
        backgroundRepeat: 'no-repeat'
    };
    return (
        <div className='w-full  h-fit pb-4 rounded-div bg-[#f9fafb]'>
            <div style={backgroundStyle} className="h-ft rounded-bottom2 w-full ">
                <div className="w-full h-full bg-black/50 pb-2 rounded-tl-xl rounded-b-xl">
                <div className="w-11/12 mx-auto text-white flex items-start gap-2 flex-col">
                    <div className="flex items-start justify-between">
                        <div className="">
                            <div className="pt-2">20% Discount</div>
                            <div className="text-[.7rem]">{desc}</div>
                        </div>

                        <div className="">
                            <Imaged src={`${tyre ? '/mechuser/tyre.svg':'/mechuser/plug.svg'}`} width={75} height={145} />
                          
                        </div>
                    </div>
                    <div className="flex items-end justify-between w-full">
                        <div className="w-fit py-.5 px-2 rounded-full bg-[#9e77ed]">
                            <button className='text-xs'>Get it now</button>
                        </div>
                        <Imaged src={`/mechuser/slider.svg`} className='mt-2' width={105} height={6} />
                    </div>
                </div>
                </div>
            </div>


            <div className="w-11/12 mx-auto mt-2  flex items-start gap-4 flex-col">
                <div className="flex items-center justify-between w-full">
                    <div className="text-[.9rem]">Sales Campaign</div>
                    <div className={`${active === 'active' ?'bg-green-200': active === 'approved'?'bg-[#f9f5e7]':'bg-[#f8eeee]'   } w-fit px-2 py-1 flex items-center gap-1 rounded-full `}>


                        <div className={`${active === 'active' ? 'bg-green-500': active === 'approved'?'bg-[#f18d09]':'bg-[#ea4337]'} w-2 h-2 rounded-full `}></div>


                        <div className={`text-[10px] ${active === 'active' ?'text-green-600': active === 'approved'?'text-[#ca8355]':'text-[#ce7771]'   }`}>{active ==='active' ? 'Active':active === 'approved'? 'Approved':'Rejected'}</div>
                    </div>

                </div>
                <div className="flex items-end gap-2 w-full justify-between ">
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-2 ">
                            <Imaged className='cursor-pointer' src={'/mechuser/calendar.svg'} width={20} height={100} alt='NSpare' />
                            <div className="main text-[.8rem]">Start Date</div>
                            <div className="main text-[.8rem]">13th May 2024</div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Imaged className='cursor-pointer' src={'/mechuser/advertisement.svg'} width={20} height={100} alt='NSpare' />
                            <div className="main text-[.8rem]">Start Date</div>
                            <div className="main text-[.8rem]">13th May 2024</div>
                        </div>
                    </div>

                    <button onClick={() =>setScreen(6)} className="px-4 py-3 rounded-md text-white text-xs bg-[#4a1b4a]">View Details</button>
                </div>
            </div>
        </div>
    )
}

export default AdsServices