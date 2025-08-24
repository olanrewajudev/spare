
import { CalculateCartSubTotal, CookieName, localCart, NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import React, { useState } from 'react'
import { CiHome } from 'react-icons/ci'
import { FaTrashAlt } from 'react-icons/fa'
import { FaArrowRight, FaMinus, FaPlus, FaTrash } from 'react-icons/fa6'
import { toast } from 'sonner'
import Cookies from "js-cookie"
import { isExpired } from 'react-jwt'
import LoginModal from '~/utils/LoginModal'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Link, useNavigate } from 'react-router'
import type { cartProps } from 'global'



export default function CartPage() {
    const [carts, setCarts] = useState<cartProps[]>(JSON.parse(localStorage.getItem(localCart) || '') ?? [])
    const navigate = useNavigate()
    const [opened, { open, close }] = useDisclosure(false);


    function DecreaseQuantity(item: cartProps) {
        if (item.cartQuantity < 2) return toast.error('Cannot decrease further')
        const result = carts.map((ele: cartProps) => {
            if (ele.id === item.id) {
                return {
                    ...ele,
                    cartQuantity: ele.cartQuantity - 1
                }
            }
            return ele
        })
        setCarts(result)
        localStorage.setItem(localCart, JSON.stringify(result))
    }

    function IncreaseQuantity(item: cartProps) {
        const result = carts.map((ele: cartProps) => {
            if (ele.id === item.id) {
                return {
                    ...ele,
                    cartQuantity: ele.cartQuantity + 1
                }
            }
            return ele
        })
        setCarts(result)
        localStorage.setItem(localCart, JSON.stringify(result))
    }

    function DeleteFromCart(item: cartProps) {
        const result = carts.filter((ele: cartProps) => ele.id !== item.id)
        setCarts(result)
        localStorage.setItem(localCart, JSON.stringify(result))
        return toast.success(`${item.name} deleted from your cart`)
    }

    function HandleCheckoutAction() {
        const token = Cookies.get(CookieName)
        if (!token) return open()
        const exp = isExpired(token)
        if (exp) return open()
        return navigate('/spare-parts/cart/checkout')
    }

    function reviewAction() {
        return navigate('/spare-parts/cart/checkout')
    }

    return (
        <>
            <Modal opened={opened} onClose={close} withCloseButton={false}>
                <div>
                    <LoginModal closeview={close} reviewAction={reviewAction} />
                </div>
            </Modal>
            <div className='w-11/12 mx-auto lg:w-10/12 mt-10'>
                <div className="flex w-2/5 mr-auto items-center justify-between">
                    <Link to={`/`}><CiHome className='text-xl cursor-pointer' /></Link>
                    <div className="text-xl text-slate-300">/</div>
                    <Link to={`/spare-parts`} className=''>All Spare parts</Link>
                    <div className="text-xl text-slate-300">/</div>
                    <h1 className='md:text-lg text-md capitalize'>Cart</h1>
                </div>
                <div className="text-2xl font-semibold mt-5">Your cart</div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="border rounded-xl p-4 h-fit">
                        {carts?.length > 0 ? carts?.map((item, index) => (
                            <div className='border-b py-3 last:border-none' key={index}>
                                <div className="grid grid-cols-2">
                                    <div className="flex gap-2">
                                        <div className="size-20 relative">
                                            <Imaged src={item?.media[0]} className="size-full object-contain rounded-full" />
                                        </div>
                                        <div className="">
                                            <div className="font-light">{item?.name}</div>
                                            <div className="font-bold">{NairaSign}{Math.floor(item?.price)?.toLocaleString()}</div>
                                        </div>
                                    </div>
                                    <div className="w-fit ml-auto">
                                        <FaTrashAlt
                                            onClick={() => DeleteFromCart(item)}
                                            className='text-red-700 cursor-pointer w-fit ml-auto' />
                                        <div className="bg-slate-100 p-2 rounded-lg mt-2 flex items-center gap-2">
                                            <button
                                                onClick={() => DecreaseQuantity(item)}
                                                className='text-sm px-2'> <FaMinus /> </button>
                                            <div className="text-sm">{item?.cartQuantity}</div>
                                            <button
                                                onClick={() => IncreaseQuantity(item)}
                                                className='text-sm px-2'> <FaPlus /> </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )) :
                            <div className="text-center">Your cart is empty at the moment</div>
                        }
                    </div>
                    <div className="border rounded-xl p-4 h-fit">
                        <div className="text-2xl font-semibold">Order Summary</div>
                        <div className="grid grid-cols-2 py-3">
                            <div className="text-zinc-500 font-light">Subtotal</div>
                            <div className="text-right font-medium">{NairaSign}{CalculateCartSubTotal(carts)?.toLocaleString()}</div>
                        </div>
                        <div className="grid grid-cols-2 py-3">
                            <div className="text-zinc-500 font-light">Discount(-20%)</div>
                            <div className="text-right font-medium text-red-700">-{NairaSign}0</div>
                        </div>
                        <div className="grid grid-cols-2 py-3">
                            <div className="text-zinc-500 font-light">Delivery fee</div>
                            <div className="text-right font-medium">{NairaSign}0</div>
                        </div>
                        <div className="grid grid-cols-2 py-3 border-t">
                            <div className="text-zinc-500 font-light">Total</div>
                            <div className="text-right font-medium">{NairaSign}{CalculateCartSubTotal(carts)?.toLocaleString()}</div>
                        </div>
                        <div className="mt-5">
                            <button
                                onClick={HandleCheckoutAction}
                                className='bg-primary rounded-lg py-3 px-5 w-full text-white flex items-center gap-2 justify-center'>Go to Checkout <FaArrowRight /> </button>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

