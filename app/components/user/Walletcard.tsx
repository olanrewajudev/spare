import { NairaSign } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import React from 'react'
import { SlEye } from 'react-icons/sl'

type bankProps = {
    data: {
        bank?: {
            account_name: string
            account_number: string
        }
        wallet?: {
            balance: string
        }
    }
}
export default function Walletcard({ data }: bankProps) {
    return (
        <div>
            <div className="bg-primary px-4 py-6 rounded-2xl">
                <div className="flex items-center justify-between">
                    <Imaged src="/user/ic2.svg" width={100} height={100} alt="NSpare" />
                    <Imaged src="/user/ic1.svg" width={20} height={100} alt="NSpare" />
                </div>
                <div className="flex text-white gap-10 my-5">
                    <div className="italic text-4xl font-semibold">{NairaSign}{parseFloat(data?.wallet?.balance ?? '')?.toLocaleString()}</div>
                    <SlEye className='mt-2' />
                </div>
                <div className="flex items-center gap-10 text-white text-sm">
                    <div className="">{data?.bank?.account_name}</div>
                    <div className="">*******{data?.bank?.account_number?.slice(-4)}</div>
                </div>
            </div>
        </div>
    )
}
