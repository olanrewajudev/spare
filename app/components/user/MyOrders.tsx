
import { Apis, fetchUrl } from '~/services/Apis'
import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { OrderRequestTimeLines, OrderTimeLines } from '~/utils/pageUtils'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import React, { useState } from 'react'
import { FaArrowLeft, FaEllipsisVertical } from 'react-icons/fa6'
import { IoArrowBack, IoArrowDown, IoArrowForward } from 'react-icons/io5'
import OrderCheckoutModal from './OrderCheckoutModal'
import { Pags } from '~/utils/functions';
import { OrderStats } from '~/utils/OrderStats'
import type { VendorOrderProps } from 'global'



const TableHeaders = [
    "Order number",
    "Total Price",
    "Delivery Fee",
    "Order Status",
    "Payment Status",
    "Contact",
    "Date",
    ""
]


function MyOrders() {
    const [opened, { open, close }] = useDisclosure(false);
    const [singles, setSingles] = useState<VendorOrderProps>({})


    const { data, isLoading, refetch } = useQuery({
        queryKey: ['auth_vendor-all-orders'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.orders.all)
            return response
        }
    })

    function OpenOrderModal(item: any) {
        setSingles(item)
        open();
    }

    function sendNotify() {
        close();
        refetch()
    }

    if (isLoading) return (
        <div>Loading...</div>
    )

    return (
        <div>
            <Modal opened={opened} onClose={close} size={"auto"}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="text-sm">
                        <div className="flex items-center gap-4 cursor-pointer text-primary" onClick={close}>
                            <FaArrowLeft />
                            <div className="font-bold text-2xl">{NairaSign}{parseFloat(singles?.total_amount || '')?.toLocaleString()}</div>
                        </div>
                        <div className="">
                        {OrderStats(singles?.order_status || '')}
                        </div>
                        <div className="text-zinc-500 p-2">Tracking no: <span className="font-bold text-primary">{singles?.tracking_number}</span> </div>
                        <div className="text-zinc-500 p-2">Payment Status: <span className="font-bold text-primary">{singles?.payment_status}</span> </div>
                        <div className="text-zinc-500 p-2">Payment Method: <span className="font-bold text-primary">{singles?.payment_method}</span> </div>
                        <div className="border border-slate-300 rounded-xl p-5 mt-3">
                            <div className="border-b pt-1 pb-3">Order Timeline</div>
                            <div className="">
                                <div className="py-3">
                                    {OrderRequestTimeLines.map((item, index) => {
                                        const findStatus = OrderRequestTimeLines.findIndex((ele, i) => ele.title === singles?.order_status)
                                        return (
                                            <div className="relative" key={index}>
                                                <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                {(index) !== OrderRequestTimeLines.indexOf(OrderRequestTimeLines[OrderRequestTimeLines.length - 1]) && <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>}
                                                <div className="flex items-center gap-5 pb-10">
                                                    <Imaged src={singles?.order_status === item.title ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} width={25} height={100} alt="NSpare" />
                                                    <div className="flex w-full items-center gap-5">
                                                        <div className="w-3/4 text-sm">{item.content}</div>
                                                        <div className="text-slate-500 text-xs text-right"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                            <div className=''>
                                {singles?.order_status === OrderTimeLines[0] &&
                                    <OrderCheckoutModal 
                                    sendNotify={sendNotify}
                                    singles={singles} />}
                            </div>
                        </div>
                    </div>
                    <div className="text-sm">
                        <div className="mb-10">
                            <div className="font-bold text-xl">Delivery Information</div>
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Contact Name</div>
                                <div className="text-right font-bold">{singles?.delivery_information?.first_name} {singles?.delivery_information?.last_name}</div>
                            </div>
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Contact Number</div>
                                <div className="text-right font-bold">{singles?.delivery_information?.phone_number}</div>
                            </div>
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Address</div>
                                <div className="text-right font-bold">{singles?.delivery_information?.address}</div>
                            </div>
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Location</div>
                                <div className="text-right font-bold">{singles?.delivery_information?.city}, {singles?.delivery_information?.state}</div>
                            </div>
                        </div>
                        <div className="font-bold text-xl">Inventories</div>
                        <div className="text-sm">
                            {singles?.vendor_orders?.map((itemData, _i: number) => (
                                <div key={_i}>
                                    {itemData?.items?.map((item: any, index: any) => (
                                        <div className="text-sm border-b p-2" key={index}>
                                            <div className="flex items-center gap-2">
                                                {item?.product?.media[0] && <div className="relative size-8">
                                                    <Imaged src={item?.product?.media[0]} />
                                                </div>}
                                                <div className="">{item?.product?.name}</div>
                                            </div>
                                            <div className="w-11/12 ml-auto">
                                                <div className="grid grid-cols-2 p-1">
                                                    <div className="">Quantity(s)</div>
                                                    <div className="text-right font-bold text-primary">{item?.quantity}</div>
                                                </div>
                                                <div className="grid grid-cols-2 p-1">
                                                    <div className="">Unit Price</div>
                                                    <div className="text-right font-bold text-primary">{NairaSign}{parseFloat(item?.product?.price)?.toLocaleString()}</div>
                                                </div>
                                                <div className="grid grid-cols-2 p-1">
                                                    <div className="">Sub total</div>
                                                    <div className="text-right font-bold text-primary">{NairaSign}{parseFloat(item?.unit_price)?.toLocaleString()}</div>
                                                </div></div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Service Fee</div>
                                <div className="text-right font-bold">{NairaSign}{parseFloat(singles?.service_fee || '')?.toLocaleString()}</div>
                            </div>
                            <div className="grid grid-cols-2 p-2 border-b">
                                <div className="">Delivery Fee</div>
                                <div className="text-right font-bold">{NairaSign}{parseFloat(singles?.delivery_fee || '')?.toLocaleString()}</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 p-2">
                            <div className="">Total</div>
                            <div className="text-right font-bold">{NairaSign}{parseFloat(singles?.total_amount || '')?.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </Modal>
            <div className="my-8">
                <div className="shad rounded-lg overflow-x-auto scrollsdown">
                    <table className="table w-full">
                        <thead>
                            <tr className='border-b bg-slate-200/50 text-sm'>
                                {TableHeaders.map((item: any, index: any) => (
                                    <th className='p-3 text-left truncate' key={index}>
                                        <div className="flex items-center gap-2">
                                            {index == 0 && <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div>} {item}
                                            {index == 0 && <IoArrowDown className='text-slate-500' />}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: any, index: any) => (
                                <tr key={index} className='border-b text-sm'>
                                    <td className="flex items-center gap-3 p-3">
                                        <div> <div className="w-6 h-6 rounded-md bg-white border border-slate-400"></div> </div>
                                        <div className='font-medium'>#{item?.tracking_number}</div>
                                    </td>
                                    <td className="truncate text-sm p-3 text-zinc-500">{NairaSign}{parseFloat(item?.total_amount)?.toLocaleString()}</td>
                                    <td className="truncate text-sm p-3 text-zinc-500">{NairaSign}{parseFloat(item?.delivery_fee)?.toLocaleString()}</td>
                                    <td className="p-3">
                                        {OrderStats(item?.order_status)}
                                    </td>
                                    <td className="p-3">
                                        {item?.payment_status}
                                    </td>
                                    <td className="p-3">
                                        {item?.user}
                                    </td>
                                    <td className="truncate text-sm p-3 text-zinc-500">{moment(item?.created_at).format("MMM DD, YYYY")}</td>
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

export default MyOrders