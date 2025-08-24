
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import { FaStar } from 'react-icons/fa6'
import { IoArrowBack } from 'react-icons/io5'

const ServicesData = [
    {
        title: 'Order confirmed with service id number',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
    {
        title: 'Vehicle issue confirmed by mechanic',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
    {
        title: 'Mechanic enroute to vehicle owner location',
        date: '12/12/23 | 13:23',
        img: '/user/ic9.svg'
    },
    {
        title: 'Order confirmed with service id number',
        date: '12/12/23 | 13:23',
        img: '/user/ic10.svg'
    },
]


export default function OrderModal({ closeView }: {closeView: () => void}) {
    return (
        <ModalLayout closeview={closeView}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-5 rounded-xl max-w-6xl">
                <div className="">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={closeView}>
                        <IoArrowBack />
                        <div className="font-medium">Battery</div>
                    </div>
                    <div className="flex my-5">
                        <div className="text-3xl font-medium">₦23,000</div>
                        <div className="flex items-center text-xs gap-1 bg-[#ECFDF3] rounded-full px-2 h-6">
                            <div className="p-1 rounded-full bg-green-600"></div>
                            <div className="capitalize text-green-600">completed</div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 mb-3 text-xs">
                        <div className="border-r pr-3">Mechanic: AutoRep</div>
                        <div className="px-3">
                            <div className="flex items-center gap-2">
                                <div className="">03 Jan 2024</div>
                                <div className="flex items-center">
                                    {new Array(5).fill(0).map((item: any, index: any) => (<FaStar key={index} className='text-yellow-400' />))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 mb-3 text-xs">
                        <div className="border-r pr-3">Tracking no: 90848500820</div>
                        <div className="px-3">
                            Order no: 90848500820
                        </div>
                    </div>
                    <div className="grid grid-cols-2 mb-3 text-xs">
                        <div className="border-r pr-3">Order qty: 2 (N12,500/unit)</div>
                        <div className="px-3">
                        Payment method: Wallet
                        </div>
                    </div>
                    <div className="border border-slate-300 rounded-xl p-5">
                        <div className="border-b pt-1 pb-3">Order Timeline</div>
                        <div className="">
                            <div className="pt-10 pb-5">
                                {ServicesData.map((item: any, index: any) => (
                                    <div className="relative" key={index}>
                                        <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                        {(index) !== ServicesData.indexOf(ServicesData[ServicesData.length - 1]) && <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>}
                                        <div className="flex items-center gap-5 pb-10">
                                            <Imaged src={item.img} width={25} height={100} alt="NSpare" />
                                            <div className="flex w-full items-center gap-5">
                                                <div className="w-3/4 text-sm">{item.title}</div>
                                                <div className="text-slate-500 text-xs text-right">{item.date}</div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                       {/* { <button className="border border-primary py-2 px-5 text-sm text-primary rounded-lg">Download order receipt</button>} */}
                    </div>
                </div>
                <div className="">
                    <img src="/user/row.jpg" alt="NSpare" className='w-full h-[22rem] lg:h-[20rem] object-cover rounded-xl' />
                    <div className=" border-t mt-5 pt-3 border-b">
                        <div className="font-medium">My service review</div>
                        <div className="flex items-center gap-3 my-5">
                            <Imaged src="/images/av22.svg" width={50} height={100} alt="NSpare" />
                            <div className="w-full">
                                <div className="flex">
                                    <div className="w-full">
                                        <div className="">Jimi Daniels</div>
                                        <div className="font-thin text-slate-500 text-sm">Lexus ix250 2019 user</div>
                                    </div>
                                    <div className="flex items-center">
                                        {new Array(5).fill(0).map((item: any, index: any) => (<FaStar key={index} className='text-yellow-400' />))}
                                        <div className="ml-2">4.8</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-sm pb-5">“These Toyota brake pads are a game-changer for my Lexus ix250 2019! The braking performance is exceptional, offering smooth and responsive stops every time. I feel confident and safe on the road knowing that my brakes are reliable, thanks to NSpare. I highly recommend these brake pads to fellow Lexus owners!”</div>
                    </div>
                </div>
            </div>
        </ModalLayout>
    )
}
