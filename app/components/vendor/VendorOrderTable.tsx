
import { Apis, fetchUrl } from '~/services/Apis'
import { NairaSign, Pags } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { OrderRequestTimeLines } from '~/utils/pageUtils'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import React, { useState } from 'react'
import { FaArrowLeft, FaEllipsisVertical } from 'react-icons/fa6'
import { IoArrowBack, IoArrowDown, IoArrowForward } from 'react-icons/io5'
import type { VendorOrderProps } from 'global'
import { OrderStats } from '~/utils/OrderStats'



const TableHeaders = [
    "Order number",
    "Date",
    "Status",
    "Customer",
    ""
]


function VendorOrderTable() {
    const [opened, { open, close }] = useDisclosure(false);
    const [singles, setSingles] = useState<VendorOrderProps>({})


    const { data, isLoading } = useQuery({
        queryKey: ['auth_vendor-all-orders'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.vendor.orders)
            return response
        }
    })

    function OpenOrderModal(item: VendorOrderProps) {
        setSingles(item)
        open();
    }

    if (isLoading) return (
        <div>Loading...</div>
    )

    return (
        <div>
            <Modal opened={opened} onClose={close} withCloseButton={false} size={"auto"}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="">
                        <div className="flex items-center gap-4 cursor-pointer text-primary" onClick={close}>
                            <FaArrowLeft />
                            <div className="">{singles?.customer?.full_name}</div>
                        </div>
                        <div className="flex items-center flex-wrap gap-2 mt-7">
                            <div className="font-bold text-2xl">{NairaSign}{parseFloat(singles?.subtotal || '')?.toLocaleString()}</div>
                            <div className="">
                                {OrderStats(singles?.order_status || '')}
                            </div>
                        </div>
                        <div className="text-zinc-500">Tracking no: <span className="font-bold text-primary">{singles?.tracking_number}</span> </div>
                        <div className="border border-slate-300 rounded-xl p-5 mt-3">
                            <div className="border-b pt-1 pb-3">Order Timeline</div>
                            <div className="">
                                <div className="py-3">
                                    {OrderRequestTimeLines.map((item, index) => {
                                        const findStatus = OrderRequestTimeLines.findIndex((ele, i) => ele.title === singles?.order_status)
                                        return (
                                            <div className="relative" key={index}>
                                                <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                {(index) !== OrderRequestTimeLines.length - 1 && <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>}
                                                <div className="flex items-center gap-5 pb-10">
                                                    <Imaged src={singles?.order_status === item.title ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} className='size-10' />
                                                    <div className="flex w-full items-center gap-5">
                                                        <div className="w-3/4 text-sm">{item.content}</div>
                                                        <div className="text-slate-500 text-xs text-right"></div>
                                                        {/* <div className="text-slate-500 text-xs text-right">{item.date}</div> */}
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className=''>
                                <button className="border border-primary py-4 px-5 text-sm text-primary rounded-lg">Download order receipt</button>
                            </div>
                        </div>
                    </div>
                    <div className="">
                        <div className="font-bold text-xl">Inventories</div>
                        <div className="border-b">
                            {singles?.items?.map((item: any, index: any) => (
                                <div className="text-sm grid grid-cols-2 gap-3 border-b last:border-none p-2" key={index}>
                                    <div className="flex items-center">
                                        {item?.product?.media[0] && <div className="relative size-8">
                                            <Imaged src={item?.product?.media[0]} />
                                        </div>}
                                        <div className="">{item?.product?.name}</div>
                                    </div>
                                    <div className="">
                                        <div className="text-right">Quantity: <span className="font-bold">{item?.quantity}</span> </div>
                                        <div className="text-right">Unit Price: <span className="font-bold">{NairaSign}{parseFloat(item?.product?.price)?.toLocaleString()}</span> </div>
                                        <div className="text-right">sub total Price: <span className="font-bold">{NairaSign}{parseFloat(item?.unit_price)?.toLocaleString()}</span> </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="grid grid-cols-2 p-2">
                            <div className="">Total</div>
                            <div className="text-right font-bold">{NairaSign}{parseFloat(singles?.subtotal || '')?.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </Modal>
            <div className="my-8">
                <div className="shad rounded-lg">
                    <table className="table w-full">
                        <thead>
                            <tr className='border-b bg-slate-200/50'>
                                {TableHeaders.map((item: any, index: any) => (
                                    <th className='p-3 text-left' key={index}>
                                        <div className="flex items-center gap-2">
                                            {index == 0 && <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>} {item}
                                            {index == 0 && <IoArrowDown className='text-slate-500' />}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: VendorOrderProps, index: number) => (
                                <tr key={index} className='border-b'>
                                    <td className="flex items-center gap-3 p-3">
                                        <div> <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div> </div>
                                        <div className='font-medium'>#{item?.tracking_number}</div>
                                    </td>
                                    <td className="truncate text-sm p-3 text-zinc-500">{moment(item?.created_at).format("MMM DD, YYYY")}</td>
                                    <td className="p-3">
                                        {OrderStats(item?.order_status || '')}
                                    </td>
                                    <td className="col-span-2 truncate text-sm p-3 text-zinc-500">
                                        <div className=''>{item?.customer?.full_name}</div>
                                    </td>
                                    <td
                                        onClick={() => OpenOrderModal(item)}
                                        className="truncate text-sm p-3 text-zinc-500 cursor-pointer"> <div className="w-fit ml-auto"><FaEllipsisVertical /></div> </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>


                    <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                        <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                            <IoArrowBack className='mt-1' /> <div className="">previous</div>
                        </div>
                        <div className="flex item-center gap-3">
                            {Pags.map((item: any, index: any) => (
                                <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-medium' : ''}`}>
                                    {item}
                                </div>
                            ))}
                        </div>
                        <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                            <div className="">next</div> <IoArrowForward className='mt-1' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default VendorOrderTable