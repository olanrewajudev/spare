import { Apis, postUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import ModalLayout from '~/utils/ModalLayout'
import PinForm from '~/utils/PinForm'
import React, { useState } from 'react'
import { IoArrowBack } from 'react-icons/io5'
import { SlExclamation } from 'react-icons/sl'

type componentProps = {
  closeview: () => void 
  refetch: () => void 
  walletStatus: string 
  bank: {
    id: number
  }
}

export default function WithdrawModal({ closeview, bank, refetch, walletStatus }: componentProps) {
  const [screen, setScreen] = useState(1)
  const [loading, setLoading] = useState(false)
  const [pins, setPins] = useState(['', '', '', '']);
  const [forms, setForms] = useState({
    amount: '',
  })
  const [error, setError] = useState({ tag: '', content: '' })

  function handleForms(e: any) {
    setForms({
      ...forms, [e.target.name]: e.target.value
    })
  }

  const NextPhase = (e: React.FormEvent)=> {
    e.preventDefault()
    if (!forms.amount) return setError({ tag: 'amount', content: `Amount to withdraw is required` })
    setScreen(2)
  }

  async function HandleSubmission(e: any) {
    e.preventDefault()
    const pinData = pins.join('')
    if (!pinData) return setError({ tag: 'pin', content: 'Transaction PIN is required' })
    if (pinData.length < 4) return setError({ tag: 'pin', content: 'Invalid PIN found' })
    if(!bank?.id) return Swals('Request Failed', `You have not linked your account to a bank yet!.`, 'error')
    const formData = {
      amount: forms.amount,
      pin: pinData
    }
    try {
      setLoading(true)
      const response = await postUrl(`${Apis.finance.wallet}${bank.id}/withdraw-here/`, formData)
      console.log(response)
      Swals('Request Successful', `success`, 'success')
      closeview()
      return refetch()
    } catch (err) {
      Swals('Request Failed', `${CatchError(err)}`, 'error')
    } finally {
      setLoading(false)
    }
  }

  if (walletStatus?.toLowerCase() === 'inactive') return (
      <ModalLayout closeview={closeview}>
          <div className="max-w-xl mx-auto w-[95vw] bg-white text-primary rounded-xl px-5 py-20">
              <div className="w-fit mx-auto text-5xl">
                  <SlExclamation />
              </div>
              <div className='text-center mt-5'>You need to activate your wallet before you proceed!.</div>
          </div>
      </ModalLayout>
  )

  return (
    <ModalLayout closeview={closeview}>
      <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl px-5">
        {screen === 1 && <div className="py-5">
          <Imaged src="/user/ic17.svg" width={60} height={100} alt="NSpare" />
          <div className="mt-5 text-xl">Enter amount</div>
          <div className="text-sm text-slate-500 mb-5">How much do you want to withdraw from your wallet?</div>
          <form onSubmit={NextPhase}>
            <Forminput isError={error.tag === 'amount' ? error.content : ''} content="Enter Amount" value={forms.amount} onChange={handleForms} name="amount" placeholder={'Enter Amount'} />
            <div className="grid grid-cols-2 items-center gap-3 -mt-4">
              <div className='mt-6'><button type="button" onClick={closeview} className="border rounded-lg py-2 px-4 w-full">Cancel</button></div>
              <Formbutton title="Next" />
            </div>
          </form>
        </div>}
        {screen === 2 && <div className="py-5">
          <div className="w-fit cursor-pointer text-2xl" onClick={() => setScreen(1)}> <IoArrowBack /> </div>
          <div className="mt-5 text-xl">Add your bank details</div>
          <div className="text-xs text-slate-500 mb-5">How much do you want to withdraw from your wallet?</div>
          <form onSubmit={HandleSubmission}>
            <div className="mt-5 text-xl">Enter PIN</div>
            <div className="text-xs text-slate-500 mb-5">Enter your 4 digit PIN to complete this transaction</div>
            <PinForm
              pins={pins}
              setPins={setPins}
            />
            {error.tag === 'pin' && <div className="text-red-700 text-sm">{error.content}</div>}
            <div className="">
              <Formbutton loading={loading} title="Proceed" />
            </div>
          </form>
        </div>}
      </div>
    </ModalLayout>
  )
}
