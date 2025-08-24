
import { Apis, patchUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError, Swals } from '~/utils/functions'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useState } from 'react'
import { FaXmark } from 'react-icons/fa6'
import type { InventoryProps } from 'global'

type componentProps = {
    single: InventoryProps 
    refetch: () => void 
    slug: string
}



export default function EditDescription({ single, refetch, slug }: componentProps) {
    const [form, setForm] = useState(single.description)
    const [errors, setErrors] = useState('')
    const [loading, setLoading] = useState(false)
    const [opened, { open, close }] = useDisclosure(false);


    async function HandleUpdating() {
        if (!form) return setErrors('Description is required')
        setErrors('')
        setLoading(true)
        const formData = {
            description: form
        }
        try {
            await patchUrl(`${Apis.vendor.inventory}${slug}/`, formData)
            Swals('Request Successful', 'Description updated successfully', 'success')
            close()
            return refetch()
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <Modal opened={opened} onClose={close} withCloseButton={false} size={"auto"}>
                <div className='w-full sm:w-[24rem] md:w-[32rem] lg:w-[40rem]'>
                    <div className='flex justify-between text-zinc-700 text-xl items-center pb-2 border-b-2 border-zinc-200'>
                        <div className=' font-bold '>Edit description</div>
                        <div className="w-fit cursor-pointer" onClick={() => close()}> <FaXmark /> </div>
                    </div>
                    <div className='mt-10'>
                        <Forminput name="form" value={form} isError={errors} onChange={(e?: any) => setForm(e.target.value)} formtype='textarea' {...{className:" !h-64"}} />
                    </div>
                    <Formbutton title="Update Description" loading={loading} onClick={HandleUpdating} />
                </div>
            </Modal>
            <button className='border w-full border-zinc-300 rounded-lg font-medium text-zinc-700 p-2' onClick={open}>Edit description</button>
        </div>
    )
}