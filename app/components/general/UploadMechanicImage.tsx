
import { Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import { FaPlus } from 'react-icons/fa6'

type componentProps = {
    isError: string 
    files: any
    setFiles: (values: any) => void
}

export default function UploadMechanicImage({ isError, files, setFiles }: componentProps) {

    function handelFileUpload(e: any) {
        if (files.length > 4) return Swals('Upload Limit', 'Cannot upload more than 5 attachments', 'info')
        const value = e.target.files[0]
        if (value) {
            if(value.size > 2000000) return Swals('File Error', 'File size must not exceed 2MB', 'info')
            if(!value.type.startsWith('image/')) return Swals('File Error', 'File must be a valid image format', 'info')
            const data = {
                file: value,
                preview: URL.createObjectURL(value),
            }
            setFiles([data, ...files])
        }
    }
    return (
        <div>
            <div className='w-fit'>
                <label className='cursor-pointer'>
                    <div className="border rounded-md border-primary w-fit text-sm py-2 px-3 flex items-center gap-2"> {files.length}/5 Click to upload image <FaPlus /> </div>
                    <input type="file" onChange={handelFileUpload} hidden />
                </label>
            </div>
            {isError && <div className="text-sm text-red-700">{isError}</div> }
            <div className="mt-5">
                <div className="flex items-center gap-2">
                    {files.map((file: {preview: string}, i: number) => (
                        <div key={i} className="size-28 relative">
                            <Imaged src={file.preview} className="object-cover" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
