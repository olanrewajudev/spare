 
import AdminLogisticsModal from '~/components/admin/AdminLogisticsModal';
import AdminMechModal from '~/components/admin/AdminMechModal';
import AdminTowsModal from '~/components/admin/AdminTowsModal';
import AdminVendorModal from '~/components/admin/AdminVendorModal';
import AnalyticsCard from '~/components/admin/AnalyticsCard'
import UserModal from '~/components/admin/UserModal';
import { Apis, fetchUrl } from '~/services/Apis';
import Forminput from '~/utils/Forminput';
import { Pags, UserCategories } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MenuItem } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import moment from 'moment';
import React, { Suspense, useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import { useNavigate, useSearchParams } from 'react-router';
import type { businessFormProps, businessOptionFormProps, businessProps } from 'global';


const TableHeaders = [
    "Name",
    "Location",
    "Email",
    "Category",
    "Phone Number",
    "",
]

const MechsTableHeaders = [
    "Name",
    "Status",
    "Profile Completed",
    "Open Time",
    "Close Time",
    "State",
    "Business TYpe",
    "Date Registered",
    "",
]

function ComponentHeader({ total, name, cats }: any) {
    const router = useNavigate()
    const [forms, setForms] = useState(cats ?? '')


    function handleForms(e: { target: { value: any; }; }) {
        const value = e.target.value
        if (!value) return false
        setForms(value)
        router(`?tag=${value}`)
    }
    return (
        <div className="flex items-center justify-between w-full px-4">
            <div className="flex items-center gap-3 w-full ">
                <div className="text-[1.4rem]">{name}</div>
                <div className="p-2 bg-[#f9f5ff] text-[.7rem] rounded-full text-[#6941C6]">{total?.toLocaleString()} {name}
                </div>
            </div>
            <div className="flex items-center justify-end w-full text-sm gap-5">
                <Forminput
                    value={forms}
                    onChange={handleForms}
                    formtype="select">
                    {UserCategories.map((item, index) => (
                        <MenuItem key={index} value={item.value}>{item.title}</MenuItem>
                    ))}
                </Forminput>
                <div className='truncate'>See all</div>
            </div>
        </div>
    )
}

const UserPage = () => {
    const [screen, setScreen] = useState({
        status: false,
        data: {}
    })
    const [actives, setActives] = useState({
        name: "",
        total: 0,
    })
    const [stats, setStats] = useState({
        vo: 0,
        mc: 0,
        sp: 0,
        ts: 0,
    })

    const { data, isLoading } = useQuery({
        queryKey: ['admin-all-users-detailings'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.user_profile.all)
            const allVo = response.results.filter((ele: { category: string; }) => ele.category === UserCategories[0].value)
            const allMc = response.results.filter((ele: { category: string; }) => ele.category === UserCategories[3].value)
            const allSp = response.results.filter((ele: { category: string; }) => ele.category === UserCategories[1].value)
            const allTs = response.results.filter((ele: { category: string; }) => ele.category === UserCategories[2].value)
            setStats({
                vo: allVo.length,
                mc: allMc.length,
                sp: allSp.length,
                ts: allTs.length,
            })
            setActives({
                name: UserCategories[0].title,
                total: response.count
            })
            return response
        }
    })


    if (isLoading) return (
        <div>
            Loading Profiles....
        </div>
    )

    function StatsComponent() {
        return (
            <>
                <div className="grid drid-cols-1 md:grid-cols-2 px-3 py-3 border rounded-xl lg:grid-cols-4 gap-4 w-full ">
                    <div className="flex items-center">
                        <AnalyticsCard width={135} height={56} title={`Vehicle Owners`} image={`/admin/car.svg`} number={stats.vo} border={false} drop={false} />
                        <div className="h-48 border "></div>
                    </div>

                    <div className="flex items-center ">
                        <AnalyticsCard width={135} height={56} title={`Mechanics`} image={`/admin/car1.svg`} number={stats.mc} border={false} drop={false} />
                        <div className="h-48 border "></div>
                    </div>


                    <div className="flex items-center ">
                        <AnalyticsCard width={100} height={45} title={`Spare parts dealers`} image={`/admin/tools.svg`} number={stats.sp} border={false} drop={false} />
                        <div className="h-48 border "></div>
                    </div>

                    <div className="flex items-center">
                        {/* <div className="h-48 border "></div> */}
                        <AnalyticsCard width={135} height={56} title={`Towing service`} image={`/admin/trucks.svg`} number={stats.ts} border={false} drop={false} />
                    </div>
                </div>
            </>
        )
    }
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <StatsComponent />
                <div className="w-full rounded-xl py-4 my-10 border">
                    <ComponentHeader total={actives.total} name={actives.name} cats={UserCategories[0].value} />

                    <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                        <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                            <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                                <tr className='w-full border'>
                                    {TableHeaders.map((item, index) => (
                                        <th scope="col" className=" px-6 py-3" key={index}>
                                            <div className="flex items-center gap-2 truncate">
                                                {index === 0 && <div className=""> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                                <div className="">{item}</div>
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {data?.results?.map((item: any, i: number) => {
                                    const isEven = i % 2 === 0;
                                    return (
                                        <tr onClick={() => setScreen({ status: true, data: item })} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                            <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                                <div className="flex items-center gap-2 truncate">
                                                    <div className="relative size-10"> <Imaged fill src={item?.profile_image} className='object-cover rounded-full' /> </div>
                                                    {item?.first_name} {item?.last_name}
                                                </div>
                                            </td>
                                            <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                                {item?.address?.slice(0, 30)}...
                                            </td>
                                            <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                                {item?.email}
                                            </td>
                                            <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                                {item?.category}
                                            </td>
                                            <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                                {item?.phone_number}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-[.7rem] text-[#866686] truncate">view more</div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                        <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                            <IoArrowBack className='mt-1' /> <div className="">previous</div>
                        </div>
                        <div className="flex item-center gap-3">
                            {Pags.map((item, index) => (
                                <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-semibold' : ''}`}>
                                    {item}
                                </div>
                            ))}
                        </div>
                        <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                            <div className="">next</div> <IoArrowForward className='mt-1' />
                        </div>
                    </div>
                </div>



                {screen.status &&
                    <UserModal
                        itemData={screen.data}
                        closeview={() => setScreen({ status: false, data: {} })}
                    />
                }
            </div>
        </div>
    )
}

const MechsScreen = () => {
    const [views, setViews] = useState<businessOptionFormProps>({})
    const [opened, { open, close }] = useDisclosure(false)
    const [btypes, setBtypes] = useState([])

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-get-all-mechanics'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.mechanics.business_types)
            setBtypes(response)
            return await fetchUrl(Apis.mechanics.all)
        }
    })

    function HandleViews(item: businessOptionFormProps) {
        setViews(item)
        open()
    }
    function closeview() {
        setViews({})
        close()
    }
    if (isLoading) return <div>Loading....</div>
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <ComponentHeader name="Mechanics" total={data?.count} cats={UserCategories[3].value} />
                <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                    <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                            <tr className='w-full border'>
                                {MechsTableHeaders.map((item, index) => (
                                    <th scope="col" className=" px-6 py-3" key={index}>
                                        <div className="flex items-center gap-2 truncate">
                                            {index === 0 && <div className=""> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                            <div className="">{item}</div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: any, i: number) => {
                                const isEven = i % 2 === 0;
                                return (
                                    <tr onClick={() => HandleViews(item)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2 truncate">
                                                <div className="relative size-10"> <Imaged fill src={item?.profile_image} className='object-cover rounded-full' /> </div>
                                                {item?.name}
                                            </div>
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.status}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.profile_completed ? 'YES' : 'NO'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.open_time}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.close_time}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.state}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.business_type}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {moment(item?.created_at).format('DD MMM YYYY')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-[.7rem] text-[#866686] truncate">view more</div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
           
                <Modal opened={opened} onClose={close} size="lg" style={{ padding: 0 }}>
                    <AdminMechModal
                        refetch={refetch}
                        btypes={btypes}
                        itemData={views}
                        closeview={closeview}
                    />
                </Modal>
        </div>
    )
}

type towsDataProps = {
    status: boolean 
    data: businessOptionFormProps
}

const TowsScreen = () => {
    const [screen, setScreen] = useState<towsDataProps>({
        status: false,
        data: {}
    })
    const [btypes, setBtypes] = useState([])

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-get-all-towings'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.mechanics.business_types)
            setBtypes(response)
            return await fetchUrl(Apis.towing_service.all)
        }
    })
    if (isLoading) return <div>Loading....</div>
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <ComponentHeader name="Towing Services" total={data?.count} cats={UserCategories[2].value} />
                <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                    <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                            <tr className='w-full border'>
                                {MechsTableHeaders.map((item, index) => (
                                    <th scope="col" className=" px-6 py-3" key={index}>
                                        <div className="flex items-center gap-2 truncate">
                                            {index === 0 && <div className=""> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                            <div className="">{item}</div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: any, i: number) => {
                                const isEven = i % 2 === 0;
                                return (
                                    <tr onClick={() => setScreen({ status: true, data: item })} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2 truncate">
                                                <div className="relative size-10"> <Imaged fill src={item?.profile_image} className='object-cover rounded-full' /> </div>
                                                {item?.name}
                                            </div>
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.status}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.profile_completed ? 'YES' : 'NO'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.open_time}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.close_time}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.state}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.business_type}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {moment(item?.created_at).format('DD MMM YYYY')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-[.7rem] text-[#866686] truncate">view more</div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
            {screen.status &&
                <AdminTowsModal
                    refetch={refetch}
                    btypes={btypes}
                    itemData={screen.data}
                    closeview={() => setScreen({ status: false, data: {} })}
                />
            }
        </div>
    )
}

const VendorScreen = () => {
    const [screen, setScreen] = useState({
        status: false,
        data: {}
    })


    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-get-all-vendors'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.vendor.business_profile)
            return response
        }
    })
    if (isLoading) return <div>Loading....</div>
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <ComponentHeader name="Vendors" total={data?.count} cats={UserCategories[1].value} />
                <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                    <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                            <tr className='w-full border'>
                                {MechsTableHeaders.map((item, index) => (
                                    <th scope="col" className=" px-6 py-3" key={index}>
                                        <div className="flex items-center gap-2 truncate">
                                            {index === 0 && <div className=""> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                            <div className="">{item}</div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: any, i: number) => {
                                const isEven = i % 2 === 0;
                                return (
                                    <tr onClick={() => setScreen({ status: true, data: item })} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2 truncate">
                                                {item?.profile_image && <div className="relative size-10"> <Imaged fill src={item?.profile_image} className='object-cover rounded-full' /> </div>}
                                                {item?.name}
                                            </div>
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.status}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.profile_completed ? 'YES' : 'NO'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.open_time ?? 'NIL'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.close_time ?? 'NIL'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.state}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.business_type}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {moment(item?.created_at).format('DD MMM YYYY')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-[.7rem] text-[#866686] truncate">view more</div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
            {screen.status &&
                <AdminVendorModal
                    refetch={refetch}
                    itemData={screen.data}
                    closeview={() => setScreen({ status: false, data: {} })}
                />
            }
        </div>
    )
}

const LogisticScreen = () => {
    const [screen, setScreen] = useState({
        status: false,
        data: {}
    })


    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-get-all-logistics'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.logistics.profile)
            return response
        }
    })
    if (isLoading) return <div>Loading....</div>
    return (
        <div className='w-full mt-10'>
            <div className="w-11/12 mx-auto ">
                <ComponentHeader name="Logistics" total={data?.count} cats={UserCategories[4].value} />
                <div className=" mt-5 relative overflow-x-auto scrollsdown w-full shadow-none sm:rounded-lg">
                    <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                            <tr className='w-full border'>
                                {MechsTableHeaders.map((item, index) => (
                                    <th scope="col" className=" px-6 py-3" key={index}>
                                        <div className="flex items-center gap-2 truncate">
                                            {index === 0 && <div className=""> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                            <div className="">{item}</div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: any, i: number) => {
                                const isEven = i % 2 === 0;
                                return (
                                    <tr onClick={() => setScreen({ status: true, data: item })} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2 truncate">
                                                {item?.profile_image && <div className="relative size-10"> <Imaged fill src={item?.profile_image} className='object-cover rounded-full' /> </div>}
                                                {item?.name}
                                            </div>
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.status}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.profile_completed ? 'YES' : 'NO'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.open_time ?? 'NIL'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.close_time ?? 'NIL'}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.state}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {item?.business_type}
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 truncate">
                                            {moment(item?.created_at).format('DD MMM YYYY')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-[.7rem] text-[#866686] truncate">view more</div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
            {screen.status &&
                <AdminLogisticsModal
                    refetch={refetch}
                    itemData={screen.data}
                    closeview={() => setScreen({ status: false, data: {} })}
                />
            }
        </div>
    )
}

function AdminUserPage() {
    const [searchParams] = useSearchParams()
    const search = searchParams.get('tag')
    return (
        <Suspense>
            {(search === UserCategories[0].value || !search) && <UserPage />}
            {(search === UserCategories[3].value && search) && <MechsScreen />}
            {(search === UserCategories[2].value && search) && <TowsScreen />}
            {(search === UserCategories[1].value && search) && <VendorScreen />}
            {(search === UserCategories[4].value && search) && <LogisticScreen />}
        </Suspense>
    )
}

export default AdminUserPage