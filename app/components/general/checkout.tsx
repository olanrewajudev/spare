import { useEffect, useState } from "react"
import { CiHome } from "react-icons/ci"
import { isExpired } from "react-jwt"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import { Apis, postUrl } from "~/services/Apis"
import Formbutton from "~/utils/Formbutton"
import Forminput from "~/utils/Forminput"
import { CalculateCartSubTotal, CatchError, CookieName, localCart, NairaSign, scrollToTop, Swals } from "~/utils/functions"
import Imaged from "~/utils/Imaged"
import Cookies from 'js-cookie'

interface CartItem {
  id: string;
  cartQuantity: number;
  name?: string;
  price?: string;
  media?: string[];
}

function SparePartCartCheckout() {
    const navigate = useNavigate()
    const [carts,] = useState<CartItem[]>(
        typeof window !== "undefined"
          ? JSON.parse(localStorage.getItem(localCart) ?? "[]")
          : []
    )
    const [error, setError] = useState({ tag: '', content: '' })
    const [pageLoad, setPageLoad] = useState(true)
    const [loading, setLoading] = useState(false)
    const [forms, setForms] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone_number: '',
        address: '',
        city: '',
        state: '',
    })
    const handleForms = (e: any) => {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    useEffect(() => {
        (() => {
            setPageLoad(true)
            const token = Cookies.get(CookieName)
            if (!token) return navigate("/spare-parts/cart")
            const exp = isExpired(token)
            if (exp) return navigate("/spare-parts/cart")
            return setPageLoad(false)
        })()
    }, [navigate])


    async function ProceedToConfirmOrder() {
        // get cart from localstorage
        const toCart: { product_id: string; quantity: number }[] = []
        carts.forEach((ele: CartItem) => {
            const data = {
                product_id: ele.id,
                quantity: ele.cartQuantity
            }
            toCart.push(data)
        })
        scrollToTop()
        if (!forms.first_name) return setError({ tag: 'first_name', content: 'First Name is required' })
        if (!forms.last_name) return setError({ tag: 'last_name', content: 'Last Name is required' })
        if (!forms.email) return setError({ tag: 'email', content: 'Email address is required' })
        if (!forms.phone_number) return setError({ tag: 'phone_number', content: 'Phone number is required' })
        if (!forms.address) return setError({ tag: 'address', content: 'Delivery Address is required' })
        if (!forms.state) return setError({ tag: 'state', content: 'State is required' })
        if (!forms.city) return setError({ tag: 'city', content: 'City is required' })
        setError({ tag: '', content: '' })
        try {
            setLoading(true)
            // add to cart
            for (let item of toCart) {
                await postUrl(Apis.cart.add, item)
            }

            // create order
            const sendform = {
                "first_name": forms.first_name,
                "last_name": forms.last_name,
                "email": forms.email,
                "phone_number": forms.phone_number,
                "address": forms.address,
                "city": forms.city,
                "state": forms.state
            }

            const response = await postUrl(Apis.orders.create, sendform)
            toast.success(response.data?.message)
            localStorage.removeItem(localCart)
            navigate(`/spare-parts/cart/checkout/confirmation/${response.data?.order?.id}`)
        } catch (error) {
            Swals('Request failed', CatchError(error), 'error')
        } finally {
            setLoading(false)
        }
    }

    if (pageLoad) return (
        <div></div>
    )

    return (

        <div className='w-11/12 mx-auto lg:w-10/12 mt-10'>
            <div className="flex w-3/5 mr-auto items-center flex-wrap justify-between text-sm">
                <Link to={`/`}><CiHome className='text-xl cursor-pointer' /></Link>
                <div className="text-xl text-slate-300">/</div>
                <Link to={`/spare-parts`} className='px-3'>All Spare parts</Link>
                <div className="text-xl text-slate-300">/</div>
                <h1 className='md:text-lg text-md px-3 capitalize'>Basch brake</h1>
                <div className="text-xl text-slate-300">/</div>
                <Link to={`/spare-parts/cart`} className='px-3'>Cart</Link>
                <div className="text-xl text-slate-300">/</div>
                <h1 className='md:text-lg text-md capitalize px-3'>Checkout</h1>
            </div>
            <div className="flex items-center gap-10 text-xl font-semibold my-5">
                <div className="">Billing Information</div>
                <div className="text-slate-500">Payment Method</div>
            </div>
            <div className="grid grid-cols lg:grid-cols-5 gap-12">
                <div className="border p-4 col-span-3 rounded-lg h-fit">
                    <form>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            <Forminput isError={error.tag === 'first_name' ? error.content : ''} name="first_name" value={forms.first_name} onChange={handleForms} label="First name*" placeholder={'Enter First name'} />
                            <Forminput isError={error.tag === 'last_name' ? error.content : ''} name="last_name" value={forms.last_name} onChange={handleForms} label="Last name*" placeholder={'Enter Last name'} />
                        </div>
                        <Forminput isError={error.tag === 'email' ? error.content : ''} name="email" value={forms.email} onChange={handleForms} label="Email Address*" placeholder={'Enter Email Address'} />
                        <Forminput isError={error.tag === 'phone_number' ? error.content : ''} name="phone_number" value={forms.phone_number} onChange={handleForms} label="Phone Number*" placeholder={'Enter Phone Number'} />
                        <Forminput isError={error.tag === 'address' ? error.content : ''} name="address" value={forms.address} onChange={handleForms} label="Delivery Address*" placeholder={'Enter Delivery Address'} />
                        <Forminput isError={error.tag === 'state' ? error.content : ''} name="state" value={forms.state} onChange={handleForms} label="State*" placeholder={'Provide your State'} />
                        <Forminput isError={error.tag === 'city' ? error.content : ''} name="city" value={forms.city} onChange={handleForms} label="City*" placeholder={'City'} />
                        {/* <Formbutton title="Save" /> */}
                    </form>
                </div>
                <div className="border rounded-xl p-4 h-fit col-span-2">
                    <div className="text-2xl font-semibold">Order Summary</div>
                    <div className="">
                        {carts?.map((item: any, index: any) => (
                            <div className='border-b py-2 last:border-none' key={index}>
                                <div className="grid grid-cols-2">
                                    <div className="flex gap-2">
                                        <div className="size-20 relative">
                                            <Imaged src={item?.media?.[0]} className="size-full object-contain rounded-full" />
                                        </div>
                                        <div className="">
                                            <div className="font-light">{item?.name}</div>
                                        </div>
                                    </div>
                                    <div className="w-fit ml-auto">
                                        <div className="font-bold">{NairaSign}{parseFloat(item?.price)?.toLocaleString()}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 py-3">
                        <div className="text-zinc-500 font-light">Subtotal</div>
                        <div className="text-right font-medium">
                            {NairaSign}
                            {CalculateCartSubTotal(
                                carts.map(item => ({
                                    price: item.price ?? "0",
                                    cartQuantity: item.cartQuantity
                                }))
                            )?.toLocaleString()}
                        </div>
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
                        <div className="text-right font-medium">
                            {NairaSign}
                            {CalculateCartSubTotal(
                                carts.map(item => ({
                                    price: item.price ?? "0",
                                    cartQuantity: item.cartQuantity
                                }))
                            )?.toLocaleString()}
                        </div>
                    </div>
                    <div className="mt-5">
                        <Formbutton title="Confirm Order" loading={loading} onClick={ProceedToConfirmOrder} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SparePartCartCheckout