

import { Apis, fetchUrl, patchUrl, postUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import Forminput from '~/utils/Forminput';
import { CatchError, NairaSign, Pags, Swals } from '~/utils/functions';
import ModalLayout from '~/utils/ModalLayout';
import { MenuItem } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import moment from 'moment';
import React, { useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import Imaged from '~/utils/Imaged';

const Tableheaders = [
    "Name",
    "Level",
    "Category",
    "Amount",
    "Duration",
    "Date Created",
]

const LevelsOptions = [
    { value: 'basic', label: 'BASIC' },
    { value: 'premium', label: 'PREMIUM' },
    { value: 'pro', label: 'PRO' }
]

const CategoriesOptions = [
    { value: 'Campaign', label: 'CAMPAIGN' },
    { value: 'Priority listing', label: 'PRIORITY LISTING' },
]

type dataProps = {
    id?: number
    name?: string
    level?: string
    category?: string
    amount?: string 
    duration_days?: number | string
    created_at?: string 
}

type viewsProps = {
    status: boolean
    data: dataProps
}

const AdminSubscription = () => {
    const [views, setViews] = useState<viewsProps>({
        status: false,
        data: {}
    })
    const [forms, setForms] = useState<dataProps>({
        name: '',
        duration_days: '',
        amount: '',
        level: '',
        category: '',
    })
    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)

    const closeview = () => {
        setViews({ status: false, data: {} })
    }

    function handleForms(e: React.ChangeEvent<HTMLInputElement>) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function Handlesubmission(e: React.FormEvent) {
        e.preventDefault()
        if (!forms.name) return setErrors({ tag: 'name', content: 'Name is required' })
        if (!forms.duration_days) return setErrors({ tag: 'duration_days', content: 'Duration in days is required' })
        if (!forms.amount) return setErrors({ tag: 'amount', content: 'Amount is required' })
        if (!forms.level) return setErrors({ tag: 'level', content: 'Levels type is required' })
        if (!forms.category) return setErrors({ tag: 'category', content: 'Category type is required' })
        setErrors({ tag: '', content: '' })
        setLoading(true)
        try {
            views.data?.id ? await patchUrl(`${Apis.support.subscriptions}${views.data?.id}/`, forms) : await postUrl(Apis.support.subscriptions, forms)
            Swals('Request Successful', 'Subscription has been submitted successfully', 'success')
            refetch()
            setForms({
                "name": "",
                "duration_days": "",
                "amount": "",
                "level": "",
                "category": "",
            })
            return closeview()
        } catch (error) {
            Swals('Request failed', CatchError(error), 'error')
        } finally {
            setLoading(false)
        }
    }

    function OpenSingles(item: dataProps) {
        setViews({ status: true, data: item })
        setForms({...forms, ...item })
    }

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-subscriptions-listings'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.support.subscriptions)
            return response
        }
    })
    if (isLoading) return <div>Loading Subscriptions...</div>
    return (
        <>

            {views.status && <ModalLayout closeview={closeview}>
                <div className="w-[32rem] mx-auto bg-white  rounded-md p-3">
                    <Imaged onClick={closeview} src={`/admin/support.svg`}className='size-20' />
                    <div className="font-bold text-2xl mb-5">{views.data?.id ? 'Update Subscription' : 'New Subscription'}</div>
                    <form onSubmit={Handlesubmission}>
                        <Forminput
                            content="Name"
                            isError={errors.tag === 'name' ? errors.content : ''}
                            name='name'
                            value={forms.name}
                            onChange={handleForms}
                        />
                        <Forminput
                            isError={errors.tag === 'duration_days' ? errors.content : ''}
                            name='duration_days'
                            value={forms.duration_days}
                            onChange={handleForms}
                            content="Duration (Days)" />
                        <Forminput
                            isError={errors.tag === 'amount' ? errors.content : ''}
                            name='amount'
                            value={forms.amount}
                            onChange={handleForms}
                            content={`Amount (${NairaSign})`} />
                        <Forminput
                        formtype="select"
                            isError={errors.tag === 'level' ? errors.content : ''}
                            name='level'
                            value={forms.level}
                            onChange={handleForms}
                            content='Levels'>
                            {LevelsOptions.map((item: any, index: any) => (
                                <MenuItem key={index} value={item.value}>{item.label}</MenuItem>
                            ))}
                        </Forminput>
                        <Forminput
                        formtype="select"
                            isError={errors.tag === 'category' ? errors.content : ''}
                            name='category'
                            value={forms.category}
                            onChange={handleForms}
                            content='Categories'>
                            {CategoriesOptions.map((item: any, index: any) => (
                                <MenuItem key={index} value={item.value}>{item.label}</MenuItem>
                            ))}
                        </Forminput>
                    <div className="my-6 grid grid-cols-2 items-center gap-5">
                        <div className='mt-5'> <button onClick={closeview} className=' py-4 rounded-md border w-full'>Cancel</button> </div>
                        <Formbutton title="Submit" loading={loading} />
                    </div>
                    </form>
                </div>
            </ModalLayout>}
            <div className="w-full rounded-xl py-4 my-10 border">
                <div className="flex items-center justify-between w-full px-4">
                    <div className="flex items-center gap-3 w-full ">
                        <div className="text-[1.4rem]">Subscriptions</div>
                        <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-purple rounded-full ">100 in total
                        </div>
                    </div>
                    <div className="w-full justify-end flex  items-center gap-5">
                        <Formbutton title='New Subscription' onClick={() => setViews({ status: true, data: {} })} className={'bg-purple'} />
                    </div>
                </div>


                <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                    <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                        <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                            <tr className='w-full border'>
                                {Tableheaders.map((item: any, index: any) => (
                                    <th key={index} scope="col" className=" px-6 py-3">
                                        {index === 0 ?
                                            <div className="flex items-center gap-3">
                                                <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>
                                                <div className="checkbox-all-search font-light " >Name</div>
                                            </div> : <div className="">{item}</div>}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {data?.results?.map((item: dataProps, i: number) => {
                                const isEven = i % 2 === 0;
                                return (
                                    <tr onClick={() => OpenSingles(item)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">
                                            <div className="flex items-center gap-2">
                                                <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>
                                                {item.name}
                                            </div>
                                        </td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 uppercase">{item.level}</td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 uppercase">{item.category}</td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">{NairaSign}{parseFloat(item.amount || '')?.toLocaleString()}</td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">{item.duration_days} Day{item?.duration_days === 1 ? '' : 's'}</td>
                                        <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900">{moment(item.created_at).format('DD MMM YYYY hh:mm a')}</td>
                                    </tr>
                                )
                            })}

                        </tbody>
                    </table>
                    <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                        <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                            <IoArrowBack className='mt-1' /> <div className="">previous</div>
                        </div>
                        <div className="flex item-center gap-3">
                            {Pags.map((item: string, index: number) => (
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
            </div>
        </>
    )
}

export default AdminSubscription