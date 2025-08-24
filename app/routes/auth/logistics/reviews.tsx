 
import Imaged from '~/utils/Imaged'
import React, { useState } from 'react'
import { IoArrowUpSharp } from 'react-icons/io5'

const Days = [
    "All",
    "Today",
    "This week",
    "Last 3 months",
    "Last 6 months",
    "This year",
]

const Reviews = [
    {
        img: '/user/ic11.svg',
        user: 'jane effiong',
        purchase: 'Alternator',
        time: '2 min ago',
        content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
    },
    {
        img: '/user/ic11.svg',
        user: 'jane effiong',
        purchase: 'Alternator',
        time: '2 min ago',
        content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
    },
    {
        img: '/user/ic11.svg',
        user: 'jane effiong',
        purchase: 'Alternator',
        time: '2 min ago',
        content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.'
    },
]

export default function ReviewsPage() {
    const [query, setQuery] = useState('This year')

    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className='grid grid-cols-1 lg:grid-cols-2 mt-10 gap-4'>
                <div className='text-3xl font-bold'>Reviews</div>
                <div className="w-full overflow-x-auto scrollsdown">
                    <div className='w-fit'>
                        <div className='flex items-center font-medium border rounded-lg truncate'>
                            {Days.map((item, index) => (
                                <div key={index}>
                                    <div className={`p-3 cursor-pointer ${index === 5 ? 'border-r-0 rounded-r-lg' : 'border-r'} ${index === 0 && 'rounded-l-lg'} ${query === item ? 'bg-black text-white' : 'text-zinc-700 '}`} onClick={() => setQuery(item)}>{item}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 mt-16'>
                <div className='col-span-2 grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    <div className='py-3 border-r border-zinc-300  flex flex-col gap-1 pl-3 pr-24 truncate'>
                        <div className='text-zinc-500'>Review count</div>
                        <div className='text-2xl font-bold'>2,000</div>
                        <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                            <IoArrowUpSharp />
                            <div>20.91% from last year</div>
                        </div>
                    </div>
                    <div className='py-3 border-r border-zinc-300  flex flex-col gap-1 pl-3 pr-24 truncate'>
                        <div className='text-zinc-500'>Average rating</div>
                        <div className='flex items-center gap-2'>
                            <div className='text-2xl font-bold'>4.0</div>
                            <Imaged src="/authvendor/stars.svg" width={60} height={60} />
                        </div>
                        <div className='py-1 px-2 bg-[#ecfdf3] text-green-700 rounded-xl flex gap-1 items-center w-fit justify-center text-xs'>
                            <IoArrowUpSharp />
                            <div>20.91% from last year</div>
                        </div>
                    </div>
                    <div className='py-3'>
                        <Imaged src="/authvendor/ratestack.svg" width={180} height={180} />
                    </div>
                </div>
            </div>
            <div className='flex flex-col mt-10'>
                {Reviews.map((item, index) => (
                    <div className={`py-10 px-3 border-t grid grid-cols-1 lg:grid-cols-4 gap-4`} key={index}>
                        <div className='flex gap-1 col-span-1'>
                            <div>
                                <Imaged src={item.img} width={60} height={60} />
                            </div>
                            <div className='flex flex-col'>
                                <div className='font-bold capitalize'>{item.user}</div>
                                <div className='text-zinc-500'>{item.time}</div>
                            </div>
                        </div>
                        <div className='flex flex-col gap-3 lg:col-span-3 text-zinc-500'>
                            <div>
                                <Imaged src="/authvendor/stars.svg" width={60} height={60} />
                            </div>
                            <div className='font-medium'>{item.content}</div>
                            <div className='flex flex-col'>
                                <div className='text-xs'>Purchase:</div>
                                <div>{item.purchase}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}