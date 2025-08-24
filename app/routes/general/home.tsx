
import React, { useEffect, useState } from 'react'
import HeaderForm from '~/components/general/HeaderForm'
import { MissionTags, NSpareWorksTags } from '~/utils/pageUtils'
import { GrLocation } from 'react-icons/gr'
import { FaStar } from 'react-icons/fa6'
import FAQs from '~/components/general/FAQs'
import GetInTouch from '~/components/general/GetInTouch'
import NspareJourney from '~/components/general/NspareJourney'
import TestimonialsComponent from '~/components/general/Testimonials'
import Imaged from '~/utils/Imaged'
import { Apis, BaseURL, clientFetchUrl } from '~/services/Apis'
import { AllMechanicOptions, MechanicAccountTypes, NairaSign } from '~/utils/functions'
import AuthRedirect from '~/components/general/AuthRedirect'
import { Link, useSearchParams } from 'react-router'

type responseProps = {
    mechanics?: {
        results?: {}[]
    }
    towing_services?: {
        results?: {}[]
    }
    spares?: {
        results?: {
            slug: string
            media: string
            name: string
            price: number
            in_stock: number
            brand: string
            quantity_in_stock: number
        }[]
    }
    signIn?: {
        access: string
        user: {
            category: string
            available_profiles: string[]
        }
    }
}


function LandingPage() {
    const [search,] = useSearchParams()
    const code = search.get("code")
    const [response, setResponse] = useState<responseProps>({})

    useEffect(() => {
        (async () => {
            const [result, towingResponse, spares] = await Promise.all([
                clientFetchUrl(`${Apis.marketplace.mechanics}`),
                clientFetchUrl(`${Apis.marketplace.towings}`),
                clientFetchUrl(`${Apis.marketplace.spare_parts}`),
            ])
            let signIn;
            const decodedCode = decodeURIComponent(code || '');
            let formbody = { code: decodedCode }
            if (code) {
                const signinRequest = await fetch(`${BaseURL}/${Apis.auth.google_oauth}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formbody),
                })
                signIn = await signinRequest.json()
            }
            return setResponse({
                mechanics: result,
                towing_services: towingResponse,
                spares: spares,
                signIn: signIn ?? null,
            })
        })()
    }, [])
    return (
        <div>
            {response.signIn ? <AuthRedirect signIn={response?.signIn} /> : null}
            <div className='h-fit homebg'>
                <div className="w-full h-full bg-black/40 flex items-center flex-col gap-4 lg:gap-8 pt-[6rem] pb-10">
                    <div className="text-white font-medium text-3xl leading-10 lg:leading-[4.5rem] lg:text-[3.8rem] w-11/12 lg:w-3/5 text-center">NSpare: Your Trusted Automotive Solution</div>
                    <div className="text-lg md:text-xl w-11/12 lg:w-3/6 mx-auto font-light text-zinc-100 text-center">Connects car owners with verified mechanics, reliable spare parts vendors and towing services for hassle-free repairs and maintenance</div>
                    <div className="mt-8">
                        <Link to="/signup" className='bg-primary text-white py-5 px-8 rounded-lg'>Get Started</Link>
                    </div>
                    <HeaderForm />
                </div>
            </div>
            <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-10/12 gap-7">
                <div className="font-semibold text-3xl lg:text-4xl text-center">Our mission</div>
                <div className="text-center text-slate-500 lg:w-4/5 text-xl font-light">To enhance economic mobility and productivity by empowering communities with access to top-notch wealth opportunities, and hassle-free automotive solutions.</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-11/12 mx-auto lg:w-10/12">
                {MissionTags.map((item, index) => (
                    <div className="flex items-center flex-col justify-center" key={index}>
                        <Imaged src={item.img} width={50} height={100} alt="NSpare" />
                        <div className="">{item.title}</div>
                        <div className="text-center text-zinc-500 items-center">{item.content}</div>
                    </div>
                ))}
            </div>
            <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-10/12 gap-7">
                <div className="font-semibold text-3xl lg:text-4xl text-center">About us</div>
                <div className="text-center text-slate-500 lg:w-4/5 text-xl font-light">NSpare is a revolutionary platform designed to streamline the automotive aftermarket segment in Nigeria. By leveraging technology and local expertise, NSpare aims to provide car owners and businesses with access to affordable and reliable repair services, genuine spare parts, and traNSparent towing service.</div>
            </div>
            <div className="w-11/12 mx-auto lg:w-10/12 flex flex-col justify-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="">
                        <Imaged src="/images/small-logo.svg" width={60} height={100} alt="NSpare" />
                        <div className="font-semibold text-3xl lg:text-4xl my-5">How NSpare Works</div>
                        <div className="">
                            {NSpareWorksTags.map((item, index) => (
                                <div className="flex gap-2 p-3" key={index}>
                                    <div><div className="bg-[#F4EBFF] rounded-full px-2.5 py-[0.1rem] h-fit w-fit self-start text-primary text-lg">{index + 1}</div></div>
                                    <div className="font-medium text-lg">{item.title} <span className="text-slate-500 font-light">{item.content}</span> </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="">
                        <Imaged src="/images/av5.svg" width={600} height={100} alt="NSpare" />
                    </div>
                </div>
            </div>
            <div className="">
                <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-3/5 gap-7">
                    <div className="font-semibold text-3xl lg:text-4xl text-center">Find skilled mechanics near you</div>
                    <div className="text-center text-slate-500 lg:w-4/5 text-xl font-light">Find a nearby mechanic based on the service you need; whether it be an emergency car repair, maintenance, diagnostics or detailing</div>
                </div>
                {(response.mechanics && Array.isArray(response?.mechanics?.results) && response?.mechanics?.results.length > 0) ? <>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-11/12 mx-auto lg:w-10/12">
                        {response?.mechanics?.results?.map((item: any, index: number) => {
                            let fields = item.business_type
                            if (item.business_type === 'All') {
                                const getFields = AllMechanicOptions.slice(1, 3)
                                fields = getFields.join('| ')
                            }
                            const isVerified = item.status === MechanicAccountTypes[MechanicAccountTypes.length - 1]?.value ? true : false
                            return (
                                <Link to={`/mechanics/${item.id}`} key={index} className='px-3 text-sm md:text-base bg-[#F9FAFB] py-6 w-full'>

                                    <div className="flex items-center flex-wrap justify-center md:justify-between gap-5">
                                        <img src={"/mechuser/online.svg"} className='' />
                                        <img src={isVerified ? "/mechuser/vm.svg" : "/mechuser/cm.svg"} className='' />
                                    </div>

                                    <div className="flex flex-col items-center justify-center text-center gap-3 text-sm">
                                        <div className="relative size-20">
                                            <Imaged src={`${item.profile_image}`} className="rounded-full object-cover" />
                                        </div>
                                        <div className="font-semibold">{item.name}</div>
                                        <div className="font-light text-slate-500 flex items-center gap-1"> <GrLocation /> <span className="text-primary">{item.address}, {item.state}</span> </div>
                                        <div className="font-light text-slate-500">{fields}</div>
                                        <div className="flex items-center gap-3">
                                            <span className=' text-slate-500'>{item.stars}</span>
                                            <div className="flex items-center">
                                                {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className={`${(i + 1) <= 4 ? `text-orange-400` : 'text-zinc-500'}`} />)}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                    <div className="w-fit mx-auto mt-20 mb-20">
                        <Link to="/mechanics" className='bg-primary py-4 px-6 rounded-lg text-white'>See all mechanics</Link>
                    </div>
                </> : <div className="text-center text-primary">No Mechanics found yet!...</div>}
            </div>
            <div className="w-11/12 mx-auto lg:w-10/12 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="">
                        <Imaged src="/images/av6.svg" width={600} height={100} alt="NSpare" />
                    </div>
                    <div className="flex flex-col justify-center">
                        <Imaged src="/images/small-logo.svg" width={60} height={100} alt="NSpare" />
                        <div className="text-xs font-medium text-primary mt-5">Our services</div>
                        <div className="font-semibold text-3xl lg:text-4xl my-5">Connecting Car Owners with Trusted Solutions</div>
                        <div className="font-light text-slate-500 text-lg leading-9 px-3 text-left w-11/12">
                            At NSpare, we offer a range of services tailored to meet the diverse needs of car owners and businesses in the automotive aftermarket. Our goal is to provide hassle-free solutions that enhance the overall experience of vehicle maintenance and repair.
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-3/5 gap-7">
                    <div className="font-semibold text-3xl lg:text-4xl text-center">Get the spare parts you need</div>
                    <div className="text-center text-slate-500 lg:w-4/5 text-xl font-light">We offer spare parts from reliable dealers and at affordable prices</div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-11/12 mx-auto lg:w-10/12">
                    {(response.spares && Array.isArray(response.spares.results)) && response.spares?.results?.map((item, index: number) => (
                        <Link to={`/spare-parts/${item?.slug}`} key={index} className='flex flex-col items-center justify-center text-center gap-3 bg-[#F9FAFB] py-6'>
                            <div className="relative size-20">
                                <Imaged src={`${item?.media[0]}`} className="size-full object-cover rounded-full" />
                            </div>
                            <div className="font-light">{item.name}</div>
                            <div className="font-semibld flex items-center gap-3">{NairaSign}{Math.floor(item.price)?.toLocaleString()} <Imaged src="/images/ic13.svg" width={25} height={100} alt="NSpare" /> </div>
                            {item?.in_stock && <div className="flex items-center gap-3 text-xs">
                                <div className=' text-slate-500'>{item?.brand} - </div>
                                <div className=' text-slate-500'>{item?.quantity_in_stock} in stock</div>
                            </div>}
                        </Link>
                    ))}
                </div>
                <div className="w-fit mx-auto mt-20 mb-20">
                    <Link to="/spare-parts" className='bg-primary py-4 px-6 rounded-lg text-white'>See all</Link>
                </div>
            </div>
            <div className="w-11/12 mx-auto lg:w-10/12 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="flex flex-col justify-center">
                        <Imaged src="/images/small-logo.svg" width={60} height={100} alt="NSpare" />
                        <div className="text-xs font-medium text-primary mt-5">Towing service</div>
                        <div className="font-semibold text-3xl lg:text-4xl my-5">When You're Stuck, We've Got You Covered</div>
                        <div className="font-light text-slate-500 text-lg leading-9 px-3 text-left w-11/12">
                            Whether you're facing a breakdown, flat tire, or roadside emergency, NSpare connects you with trusted tow truck operators who are ready to lend a hand. With just a few clicks, you can access our network of reliable towing service providers, ensuring quick and efficient help whenever you need it. Trust NSpare to be your go-to platform for hassle-free towing assistance, keeping you moving forward with confidence.
                        </div>
                    </div>
                    <div className="">
                        <Imaged src="/images/av23.svg" width={600} height={100} alt="NSpare" />
                    </div>
                </div>
            </div>
            <div className="">
                <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-3/5 gap-7">
                    <div className="font-semibold text-3xl lg:text-4xl text-center">Contact a towing service for your vehicle</div>
                    <div className="text-center text-slate-500 lg:w-4/5 text-xl font-light">Find a nearby towing service to take your vehicle wherever it needs to be</div>
                </div>
                {Array.isArray(response.towing_services?.results) && response?.towing_services?.results?.length > 0 ? <>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 w-11/12 mx-auto lg:w-10/12">
                        {response?.towing_services?.results?.map((item: any, index: number) => {
                            let fields = item.business_type
                            if (item.business_type === 'All') {
                                const getFields = AllMechanicOptions.slice(1, 3)
                                fields = getFields.join('| ')
                            }
                            return (
                                item?.status?.toLowerCase() === 'licensed' && <Link to={`/towing/${item.id}`} key={index} className='flex flex-col px-5 text-sm md:text-base items-center justify-center text-center gap-3 bg-[#F9FAFB] py-6 w-full'>
                                    <div className={`${item.status === 'LICENSED' ? 'text-green-700 bg-green-100/90' : 'text-orange-700 bg-[#FFFAEB]'} flex items-center text-xs mr-auto rounded-full h-[1.4rem] px-3 capitalize gap-2 ml-10`}> <div className={`w-2 h-2 rounded-full ${item.status === 'LICENSED' ? 'bg-green-700' : 'bg-orange-700'}`}></div> {item.status}</div>
                                    <div className="relative size-20">
                                        <Imaged src={`${item.profile_image}`} className="rounded-full object-cover" />
                                    </div>
                                    <div className="font-semibold">{item.name}</div>
                                    <div className="font-light text-slate-500 flex items-center gap-1"> <GrLocation /> <span className="text-primary">{item.address}, {item.state}</span> </div>
                                    <div className="font-light text-slate-500">{fields}</div>
                                    {/* <div className="flex items-center gap-3">
                    <span className=' text-slate-500'>{item.stars}</span>
                    <div className="flex items-center">
                      {new Array(5).fill(0).map((ele, i) => <FaStar key={i} className={`${(i + 1) <= 4 ? `text-orange-400` : 'text-zinc-500'}`} />)}
                    </div>
                  </div> */}
                                </Link>
                            )
                        })}
                    </div>
                </> : <div className="text-center text-primary">No Towing service found yet!...</div>}
                <div className="w-fit mx-auto mt-20 mb-20">
                    <Link to="/towing" className='bg-primary py-4 px-6 rounded-lg text-white'>See all towing services</Link>
                </div>
            </div>
            <FAQs />
            <TestimonialsComponent />
            <GetInTouch />
            <NspareJourney />
        </div>
    )
}

export default LandingPage