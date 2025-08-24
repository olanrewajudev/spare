

import { Apis, fetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { NairaSign } from '~/utils/functions'
import { useQuery } from '@tanstack/react-query'
import React, { Suspense, useCallback, useEffect, useState } from 'react'
import { FaEllipsisVertical } from 'react-icons/fa6'
import { SlEye } from 'react-icons/sl'
import { CiUnlock } from 'react-icons/ci'
import WalletPinModal from '~/components/user/WalletPinModal'
import moment from 'moment'
import Walletcard from './Walletcard'
import LinkBank from '~/components/user/LinkBank'
import SendFundModal from '~/components/user/SendFundModal'
import UserFundModal from '~/components/user/UserFundModal'
import WithdrawModal from '~/components/user/WithdrawModal'



const Stats = [
    "all",
    "credits",
    "debits",
]

const TableHeaders = [
    "Transaction",
    "Amount",
    "Balance",
    "",
]

const TransactionImage = [
    `/user/ic7.svg`,
    `/user/ic8.svg`
]

type insightProps = {
    results?: {
        category: string 
        effective_date: string
        amount: string 
        current_balance: number
    }[]
}

export default function WalletPageComponent() {

    const [query, setQuery] = useState({ tag: 'all', api: '' })
    const [view, setView] = useState(false)
    const [view2, setView2] = useState(false)
    const [view3, setView3] = useState(false)
    const [view4, setView4] = useState(false)
    const [view5, setView5] = useState(false)
    const [insight, setInsight] = useState<insightProps>({})
    const [loading, setLoading] = useState(true)

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['auth-user-wallet-page'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.finance.my_wallet)
            const response2 = await fetchUrl(Apis.finance.wallet_bank_account)
            return {
                wallet: response,
                bank: response2.count > 0 ? response2.results[0] : false,
            }
        }
    })

    const FetchTransactions = useCallback(async (api: string) => {
        setLoading(true)
        try {
            const response = await fetchUrl(api ? api : `${Apis.finance.insights}`)
            setInsight(response)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        FetchTransactions("")
    }, [FetchTransactions])

    function HandleQuery(item: any) {
        let output = "";
        if (item === Stats[0]) {
            output = `${Apis.finance.insights}`
        }
        else if (item === Stats[1]) {
            output = `${Apis.finance.insights}credits/`
        }
        else if (item === Stats[2]) {
            output = `${Apis.finance.insights}debits/`
        }
        setQuery({
            tag: item,
            api: output,
        })
        FetchTransactions(`${output}`)
    }

    if (isLoading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="spinner-border text-primary" role="status">
                <div className='my-20 text-center text-primary'>Loading Data...</div>
            </div>
        </div>
    )

    return (
        <>
            {view && <WithdrawModal
                bank={data?.bank}
                walletStatus={data?.wallet?.status}
                refetch={refetch}
                closeview={() => setView(false)}
            />}
            {view2 && <SendFundModal
                refetch={refetch}
                walletStatus={data?.wallet?.status}
                closeview={() => setView2(false)}
            />}
            {view3 && <UserFundModal
                walletStatus={data?.wallet?.status}
                closeview={() => { setView3(false); refetch() }}
            />}
            {view4 && <LinkBank
                data={data?.bank}
                refetch={refetch}
                closeview={() => setView4(false)} />}
            {view5 && <WalletPinModal
                wallet={data?.wallet}
                refetch={refetch}
                closeview={() => setView5(false)} />}
            <div className='w-11/12 mx-auto mt-10'>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                    <Walletcard data={data || {}} />
                    <div className="shad px-6 py-8 rounded-lg cursor-pointer" onClick={() => setView5(true)}>
                        <div className="flex items-center text-xs md:text-sm justify-between mb-5">
                            <div className="">Wallet Pin</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <div className="bg-primary-light p-3 rounded-xl text-3xl text-purple w-fit"> <CiUnlock /> </div>
                    </div>
                    <div className="shad px-6 py-8 rounded-lg cursor-pointer" onClick={() => setView3(true)}>
                        <div className="flex items-center text-xs md:text-sm justify-between mb-5">
                            <div className="">Fund wallet</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <Imaged src="/user/ic3.svg" width={50} height={100} alt="NSpare" />
                    </div>
                    <div className="shad px-6 py-8 rounded-lg cursor-pointer" onClick={() => setView2(true)}>
                        <div className="flex items-center text-xs md:text-sm justify-between mb-5">
                            <div className="">Send fund</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <Imaged src="/user/ic4.svg" width={50} height={100} alt="NSpare" />
                    </div>
                    <div className="shad px-6 py-8 rounded-lg cursor-pointer" onClick={() => setView(true)}>
                        <div className="flex items-center text-xs md:text-sm justify-between mb-5">
                            <div className="">Withdraw fund</div>
                            <div className=""> <FaEllipsisVertical /> </div>
                        </div>
                        <Imaged src="/user/ic5.svg" width={50} height={100} alt="NSpare" />
                    </div>
                </div>

                <div className="bg-primary-light p-4 flex items-center my-10 justify-center rounded-lg gap-4 flex-col lg:flex-row">
                    <div className="text-sm text-primary">{!data?.bank ? 'No wallet linked yet.' : `Wallet is linked to card`}</div>
                    <div className="flex items-center justify-between bg-[#F4EBFF] py-3 w-11/12 lg:w-2/5 px-4 rounded-lg">
                        <div className="flex items-center gap-4">
                            <Imaged src="/user/ic6.svg" width={50} height={100} alt="NSpare" />
                            {!data?.bank ? <div className="">**********</div> : <div className="">
                                <div className="text-sm md:text-base">{data?.bank?.account_name}</div>
                                <div className="text-sm md:text-base">******{data?.bank?.account_number?.slice(-5)}</div>
                            </div>}
                        </div>
                        <button onClick={() => setView4(true)}>{!data?.bank ? 'Create' : 'Change'}</button>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    {Stats.map((item: any, index: any) => (
                        <div
                            onClick={() => HandleQuery(item)}
                            className={`capitalize cursor-pointer p-3 ${index === 0 && 'rounded-tl-lg rounded-bl-lg'} ${index === 2 && 'rounded-tr-lg rounded-br-lg'} border border-slate-300 ${query.tag === item ? 'bg-primary text-white' : ''}`} key={index}>{item}</div>
                    ))}
                </div>

                {/* =================   TABLE COMPONENT =============== */}
                <div className="my-10">
                    <div className="shad rounded-lg">
                        <div className="flex items-center justify-between p-3">
                            <div className="text-xl">Transaction history </div>
                            <div className=""> <button className="py-2 px-5 rounded-lg border">Download data</button> </div>
                        </div>

                        <div className="border relative overflow-x-auto shadow-none sm:rounded-lg">
                            <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
                                    <tr>
                                        {TableHeaders.map((item: any, index: any) => (
                                            <th key={index} scope="col" className="px-6 py-3">
                                                <div className="flex items-center gap-2">
                                                    {index < 1 && <div> <div className="size-5 rounded-md border border-zinc-400"></div> </div>}
                                                    {item}
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {!loading && insight?.results?.map((item, i: number) => {
                                        const isEven = i % 2 === 0;
                                        return (
                                            <tr key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b text-sm cursor-pointer `}>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div><div className="size-5 rounded-md border border-zinc-400"></div></div>
                                                        <Imaged src={!item.category.endsWith('funding') ? TransactionImage[0] : TransactionImage[1]} width={40} height={40} />
                                                        <div>
                                                            <div className="">{item.category}</div>
                                                            <div className="text-xs text-slate-500 truncate">{moment(item.effective_date).format('ddd, Do MMM YYYY - hh:mmA')}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {NairaSign}{item.amount?.toLocaleString()}
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {NairaSign}{item.current_balance?.toLocaleString()}
                                                </td>
                                                <td className="col-span-1 truncate text-sm p-3 text-purple"> <div className="w-fit ml-auto"><FaEllipsisVertical /></div> </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                            {loading && <div>
                                <div className="text-center">Loading transactions...</div>
                            </div>}
                            {!(loading && (insight.results && insight.results?.length < 1)) && <div>
                                <div className="text-center">No records found...</div>
                            </div>}
                            {!loading && !insight && <div>
                                <div className="text-center">Unable to display transactions</div>
                            </div>}
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}
