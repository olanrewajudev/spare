
import { Apis, patchUrl, postUrl } from '~/services/Apis'
import BankOptions from '~/utils/BankOptions'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, Swals } from '~/utils/functions'
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'

type componentProps = {
    closeview: () => void
    refetch: () => void
    data: {
        account_name: string
        account_number: string
        bank_code: string
        bank_name: string
        id: number
    }
}

export default function LinkBank(props: componentProps) {
    const { data } = props
    const [loading, setLoading] = useState(false)
    const [forms, setForms] = useState({
        "account_name": data?.account_name ?? "",
        "account_number": data?.account_number ?? "",
        "bank_code": data?.bank_code ?? "",
        "bank_name": data?.bank_name ?? ""
    })
    const [errors, setErrors] = useState({ tag: '', content: '' })
    function handleForms(e: any) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    async function handleSubmission(e: React.FormEvent) {
        e.preventDefault()
        if (!forms.account_name) return setErrors({ tag: "account_name", content: 'Account Name is required' })
        if (!forms.account_number) return setErrors({ tag: "account_number", content: 'Account Number is required' })
        if (!forms.bank_name) return setErrors({ tag: "bank_name", content: 'Bank Name is required' })
        setErrors({ tag: '', content: '' })
        setLoading(true)
        const formData = {
            ...forms,
            account_name: forms.account_name.toUpperCase()
        }
        try {
            let output = ''
            if (data?.id) {
                await patchUrl(`${Apis.finance.wallet_bank_account}${data?.id}/`, formData)
                output = 'Bank account updated successfully'
            } else {
                await postUrl(Apis.finance.wallet_bank_account, formData)
                output = 'Bank account linked successfully'
            }
            Swals('Request successful', output, 'success')
            props.closeview()
            props.refetch()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    function Setup(val: {code?: string, name: string}) {
        return setForms({
            ...forms,
            bank_code: val.code || '',
            bank_name: val.name,
        })
    }
    return (
        <ModalLayout closeview={props.closeview}>
            <div className="max-w-lg mx-auto w-[95dvw] bg-white rounded-xl p-5">
                <div className="text-xl font-bold">Link Bank Account</div>
                <form onSubmit={handleSubmission}>
                    <Forminput
                        content="Account Name"
                        name="account_name"
                        value={forms.account_name}
                        onChange={handleForms}
                        isError={errors.tag === 'account_name' ? errors.content : ''}
                    />
                    <Forminput content="Account Number"
                        name="account_number"
                        value={forms.account_number}
                        onChange={handleForms}
                        isError={errors.tag === 'account_number' ? errors.content : ''}
                    />
                    <BankOptions title="--Select Bank--" setup={Setup} defaultValue={data?.bank_name ?? ""} />
                    {errors.tag === 'bank_name' && <div className="text-red-700 text-sm">{errors.content}</div>}
                    <Formbutton title="Submit" loading={loading} />
                </form>
            </div>
        </ModalLayout>
    )
}
