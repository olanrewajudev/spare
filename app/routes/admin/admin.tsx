
import React, { useState } from 'react'
import UserModal from '~/components/admin/UserModal'
import { useQuery } from '@tanstack/react-query'
import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { Link } from 'react-router'

const TableHeaders = [
  "Name",
  "Location",
  "Email",
  "Category",
  "Phone Number",
  "",
]


const AdminPage = () => {
    const [screen, setScreen] = useState({
        status: false,
        data: {}
    })

  const { data, isLoading } = useQuery({
    queryKey: ['admin-all-users-detailings-dashboard'],
    queryFn: async () => {
      const response = await fetchUrl(Apis.user_profile.all)
      return response
    }
  })

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="w-11/12 mx-auto lg:w-10/12 mt-16">
      <div className="flex lg:flex-row flex-col gap-5 items-start justify-between w-full">
        <div className="flex items-start gap-2 flex-col">
          <div className="text-3xl">Welcome back, <span>Admin</span></div>
          <div className="text-slate-500">Track and manage everything NSpare.</div>
        </div>

        <div className="flex items-center gap-2 lg:w-[30%] rounded-md border h-10 px-2">
          <Imaged src={`/admin/search.svg`} width={20} height={20} alt='NSpare' />
          <input type="text" className='h-full   outline-none w-full
          ' placeholder='search' />
        </div>
      </div>

      <div className="mt-10  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="w-52 rounded-full h-52  bg-[#f9f5ff] flex items-center justify-center">
          <div className="w-40 h-40 rounded-full  bg-white flex items-center justify-center">
            <div className="flex items-center flex-col gap-1">
              <div className="text-[.5rem]">NSpare total revenue</div>
              <div className="font-bold text-lg">₦20,000,000</div>
            </div>
          </div>
        </div>
        <Imaged src={`/admin/line-bar-chat.svg`} width={346} className='' height={240} alt='NSpare' />
        <div className="lg:w-72 h-52 rounded-sm border">
          <div className="w-11/12 mx-auto py-2 flex items-start gap-4 flex-col">
            <div className="flex items-center w-full justify-between">
              <div className="text-[.8rem]">Total vehicle owners</div>
              <Imaged src={`/admin/chevron-down.svg`} width={20} height={20} alt='NSpare' />
              <Imaged src={`/admin/Dropdown.svg`} width={20} height={20} alt='NSpare' />
            </div>
            <Imaged src={`/admin/car.svg`} width={135} height={100} alt='NSpare' />
            <div className="font-bold text-[1.5rem]">14</div>
            <div className="text-[.9rem]">Since January 2024</div>
          </div>
        </div>
        <div className="lg:w-72 h-52 rounded-sm border">
          <div className="w-11/12 mx-auto py-2 flex items-start gap-4 flex-col">
            <div className="flex items-center w-full justify-between">
              <div className="text-[.8rem]">Total services</div>
              <Imaged src={`/admin/Dropdown.svg`} width={20} height={20} alt='NSpare' />
            </div>
            <Imaged src={`/admin/steering.svg`} width={68} height={100} alt='NSpare' />
            <div className="font-bold text-[1.5rem]">14</div>
            <div className="text-[.9rem]">Since January 2024</div>
          </div>
        </div>
      </div>

      <div className="py-3 rounded-md font-semibold w-full bg-[#f9f5ff] my-10 text-center text-[.9rem] main items-center justify-center"> <Link to="/admin/analytics"> See all NSpare Analytics </Link> </div>

      <div className="w-full rounded-xl py-4 border">
        <div className="flex items-start md:items-center justify-between w-full px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 w-full ">
            <div className="lg:text-[1.4rem] text-sm">Highly rated vehicle owners</div>
            <div className="p-2 bg-[#f9f5ff]   lg:text-[.7rem] text-sm rounded-full text-[#6941C6]
            ">100 vehicle owners
            </div>
          </div>
          <div className="lg:w-1/4 flex flex-col md:flex-row items-center gap-3 md:items-center  w-full">
            <div className="flex items-center gap-3">
              <div className="text-[.9rem]">Vehicle owners</div>
              <Imaged src={`/admin/chevron-down.svg`} width={20} height={20} alt='NSpare' />
            </div>
            <button>See all</button>
          </div>
        </div>

        <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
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
              {data?.results?.map((item: {profile_image: string, first_name: string, last_name: string, address: string, email: string, category: string, phone_number: number, }, i: number) => {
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
      </div>
      {screen.status &&
        <UserModal
        itemData={screen.data}
          closeview={() => setScreen({status: false, data: {}})}
        />
      }
    </div>
  )
}

export default AdminPage