import { Link, useParams } from "react-router"
import { NairaSign } from "~/utils/functions"
import Imaged from "~/utils/Imaged"
import OrderCheckoutModal from "../user/OrderCheckoutModal"
import { OrderRequestTimeLines, OrderTimeLines } from "~/utils/pageUtils"
import { OrderStats } from "~/utils/OrderStats"
import { FaArrowLeft } from "react-icons/fa6"
import { Apis, fetchUrl } from "~/services/Apis"
import { useQuery } from "@tanstack/react-query"
import { useSelector } from "react-redux"
import React from "react"
import type { RootState } from "~/lib/store"

function SparePartOrderConfirmation() {
    const { id } = useParams()
    const { profile } = useSelector((state: RootState) => state.data)


    const { data, isLoading, refetch } = useQuery({
        queryKey: ['get-order-marketplace'],
        queryFn: async () => {
            const response = await fetchUrl(`${Apis.orders.single}${id}/`)
            return response
        }
    })


    function sendNotify() {
        refetch()
    }


    if (isLoading) return (
        <div>Loading...</div>
    )
    return (
        <>
            <div className='w-11/12 lg:w-10/12 mx-auto mt-20'>
                <div className="w-fit">
                    <Link to="/spare-parts/cart/checkout" className='text-xs text-primary flex items-center gap-2'>
                        <FaArrowLeft />
                        <div className="">Order confirmation</div>
                    </Link>
                </div>
                <div className="text-3xl font-semibold flex mb-12 items-center gap-5">Thank you for your order! <Imaged src="/mechanic/tick.svg" width={50} height={100} /> </div>
                <div className="flex flex-col gap-8">
                    <div className="font-light">Hello {profile?.first_name} {profile?.last_name},</div>
                    <div className="font-light">Thank you for shopping with us at NSpare. You ordered the following:</div>
                    <div className="">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            <div className="text-sm">
                                <div className="flex items-center gap-4 cursor-pointer text-primary">
                                    <FaArrowLeft />
                                    <div className="font-bold text-2xl">{NairaSign}{parseFloat(data?.total_amount)?.toLocaleString()}</div>
                                </div>
                                <div className="">
                                    {OrderStats(data?.order_status)}
                                </div>
                                <div className="text-zinc-500 p-2">Tracking no: <span className="font-bold text-primary">{data?.tracking_number}</span> </div>
                                <div className="text-zinc-500 p-2">Payment Status: <span className="font-bold text-primary">{data?.payment_status}</span> </div>
                                <div className="text-zinc-500 p-2">Payment Method: <span className="font-bold text-primary">{data?.payment_method}</span> </div>
                                <div className="border border-slate-300 rounded-xl p-5 mt-3">
                                    <div className="border-b pt-1 pb-3">Order Timeline</div>
                                    <div className="">
                                        <div className="py-3">
                                            {OrderRequestTimeLines.map((item, index) => {
                                                const findStatus = OrderRequestTimeLines.findIndex((ele, i) => ele.title === data?.order_status)
                                                return (
                                                    <div className="relative" key={index}>
                                                        <div className={`absolute top-0 left-[1.7rem] p-1.5 rounded-full bg-slate-300`}></div>
                                                        {index !== OrderRequestTimeLines.length - 1 && (
                                                            <div className="w-[0.11rem] py-10 h-full bg-slate-300 absolute top-0 left-8"></div>
                                                        )}
                                                        <div className="flex items-center gap-5 pb-10">
                                                            <Imaged src={data?.order_status === item.title ? '/user/ic9.svg' : findStatus > index ? item.img : "/user/ic12.svg"} width={25} height={100} alt="NSpare" />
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
                                        {data?.order_status === OrderTimeLines[0] &&
                                            <OrderCheckoutModal
                                                sendNotify={sendNotify}
                                                singles={data} />}
                                    </div>
                                </div>
                            </div>
                            <div className="text-sm">
                                <div className="mb-10">
                                    <div className="font-bold text-xl">Delivery Information</div>
                                    <div className="grid grid-cols-2 p-2 border-b">
                                        <div className="">Contact Name</div>
                                        <div className="text-right font-bold">{data?.delivery_information?.first_name} {data?.delivery_information?.last_name}</div>
                                    </div>
                                    <div className="grid grid-cols-2 p-2 border-b">
                                        <div className="">Contact Number</div>
                                        <div className="text-right font-bold">{data?.delivery_information?.phone_number}</div>
                                    </div>
                                    <div className="grid grid-cols-2 p-2 border-b">
                                        <div className="">Address</div>
                                        <div className="text-right font-bold">{data?.delivery_information?.address}</div>
                                    </div>
                                    <div className="grid grid-cols-2 p-2 border-b">
                                        <div className="">Location</div>
                                        <div className="text-right font-bold">{data?.delivery_information?.city}, {data?.delivery_information?.state}</div>
                                    </div>
                                </div>
                                <div className="font-bold text-xl">Inventories</div>
                                <div className="text-sm">
                                    {data?.vendor_orders?.map((itemData: any, _i: any) => (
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
                                        <div className="text-right font-bold">{NairaSign}{parseFloat(data?.service_fee)?.toLocaleString()}</div>
                                    </div>
                                    <div className="grid grid-cols-2 p-2 border-b">
                                        <div className="">Delivery Fee</div>
                                        <div className="text-right font-bold">{NairaSign}{parseFloat(data?.delivery_fee)?.toLocaleString()}</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 p-2">
                                    <div className="">Total</div>
                                    <div className="text-right font-bold">{NairaSign}{parseFloat(data?.total_amount)?.toLocaleString()}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="font-light">We’ll send a confirmation when your order ships.</div>
                    <div className="mt-5">
                        <Link to="/spare-parts" className='bg-primary py-3 px-5 rounded-lg text-white'>Explore NSpare</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SparePartOrderConfirmation