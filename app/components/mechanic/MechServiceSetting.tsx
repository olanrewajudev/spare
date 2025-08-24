import { Apis, fetchUrl, patchUrl, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { AllMechanicOptions, BusinessTags, CatchError, Swals } from '~/utils/functions'
import ModalLayout from '~/utils/ModalLayout'
import { MenuItem } from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import moment from 'moment'
import React, { useState } from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'

const TableData = [
  "Name",
  "Desctiption",
  "Category",
  "Approved",
  "Date Created",
]

type viewsProps = {
  status: boolean 
  data: {
    id?: number
  }
}


export default function MechServiceSetting({businessTag}: {businessTag: string}) {
  const [views, setViews] = useState<viewsProps>({ status: false, data: {} })
  const [forms, setForms] = useState({
    "description": "",
    "name": "",
    "category": ""
  })
  const [errors, setErrors] = useState({ tag: '', content: '' })
  const [loading, setLoading] = useState(false)

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['settings-mechanics-services'],
    queryFn: async () => {
      if(businessTag === BusinessTags[0]) {
        return await fetchUrl(`${Apis.towing_service.services}`)
      }
      if(businessTag === BusinessTags[1]) {
        return await fetchUrl(`${Apis.mechanics.services}`)
      }
      
    }
  })

  function HandleForms(e: any) {
    setForms({ ...forms, [e.target.name]: e.target.value })
  }

  function OpenViews(item: any) {
    setForms({
      "description": item.description,
      "name": item.name,
      "category": item.category
  })
  setViews({status: true, data: item})
  }

  async function HandleSubmission(e: any) {
    e.preventDefault()
    if (!forms.name) return setErrors({ tag: 'name', content: 'Service name is required' })
    if (!forms.description) return setErrors({ tag: 'description', content: 'Service description is required' })
    if (!forms.category) return setErrors({ tag: 'category', content: 'Service category is required' })
    try {
      setLoading(true)
      if(views.data?.id) {
        if(businessTag === BusinessTags[0]) {
          await patchUrl(`${Apis.towing_service.services}/${views.data?.id}/`, forms)
        }
        if(businessTag === BusinessTags[1]) {
          await patchUrl(`${Apis.mechanics.services}/${views.data?.id}/`, forms)
        }
        Swals('Request Successful', 'Service updated successfully', 'success')
      }else {
        if(businessTag === BusinessTags[0]) {
          await postUrl(Apis.towing_service.services, forms)
        }
        if(businessTag === BusinessTags[1]) {
          await postUrl(Apis.mechanics.services, forms)
        }
        Swals('Request Successful', 'Service added successfully, awaiting admin approval', 'success')
      }
      setForms({
        "description": "",
        "name": "",
        "category": ""
      })
      refetch()
      setViews({ status: false, data: {} })
    } catch (error) {
      Swals('Request Failed', `${CatchError(error)}`, 'error')
    } finally {
      setLoading(false)
    }
  }
  if (isLoading) return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 mb-10">
        <div className=""></div>
        <div className=""></div>
        <div className=""> <Formbutton onClick={() => setViews({ status: true, data: {} })} title="Add Service" /> </div>
      </div>
      <div>Loading Data...</div>
    </>
  )
  return (
    <>
      {views.status && <ModalLayout closeview={() => setViews({ status: false, data: {} })}>
        <div className="max-w-xl mx-auto w-[95vw] bg-white rounded-xl p-5">
          <div className="font-bold text-2xl p-4">Manage Services</div>
          <form onSubmit={HandleSubmission}>
            <Forminput isError={errors.tag === 'name' ? errors.content : ''} value={forms.name} name="name" content="Name" onChange={HandleForms} />
            <Forminput isError={errors.tag === 'description' ? errors.content : ''} value={forms.description} name="description" content="Description" formtype='textarea' onChange={HandleForms} />
            <Forminput isError={errors.tag === 'category' ? errors.content : ''} value={forms.category} name="category" content="Category" formtype='select' onChange={HandleForms}>
              {AllMechanicOptions.map((item: any, index: any) => (
                <MenuItem key={index} value={item}>{item}</MenuItem>
              ))}
            </Forminput>
            <Formbutton loading={loading} title="Save" />
          </form>
        </div>
      </ModalLayout>}
      <div className="grid grid-cols-2 md:grid-cols-5 mb-10">
        <div className=""></div>
        <div className=""></div>
        <div className=""></div>
        <div className=""></div>
        <div className=""> <Formbutton onClick={() => setViews({ status: true, data: {} })} title="Add Service" /> </div>
      </div>

      <div className='w-full'>
        <div className="border relative overflow-x-auto scrollsdown shadow-none sm:rounded-lg">
          <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
            <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
              <tr>
                {TableData.map((item: any, index: any) => (
                  <th key={index} scope="col" className="px-6 py-3">
                    <div className="flex items-center gap-2 truncate">
                      {index < 1 && <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                      {item}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.results?.map((item: any, i: any) => {
                const isEven = i % 2 === 0;
                return (
                  <tr 
                  onClick={() => OpenViews(item)}
                  key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b text-sm cursor-pointer `}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 truncate">
                        <div><div className="size-5 rounded-md border border-zinc-400"></div></div>
                        <div>
                          <div className="">{item.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 truncate">
                      {item.description?.slice(0, 30)}...
                    </td>
                    <td className="px-6 py-4 truncate">
                      {item.category}
                    </td>
                    <td className="px-6 py-4 truncate">
                      {item.is_approved ? 'Approved' : 'Not Approved'}
                    </td>
                    <td className="px-6 py-4 truncate">
                      {moment(item.created_at).format('YYYY-MM-DD')}
                    </td>
                    <td className="col-span-1 truncate text-sm p-3 text-purple"> <div className="w-fit ml-auto"><FaEllipsisVertical /></div> </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
