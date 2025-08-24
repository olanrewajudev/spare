import Imaged from "./Imaged";
import { ServiceRequestTimeLines } from "./pageUtils";


export default function ServiceStatus(value: string) {
    let className, imageName;
    if (ServiceRequestTimeLines[0]?.title.includes(value?.toLowerCase())) {
        className = `bg-[#fffaeb] text-[#d5956b]`
        imageName = '/mechuser/loader.svg'
    }
    if (ServiceRequestTimeLines[1]?.title?.includes(value?.toLowerCase())) {
        className = `bg-orange-100 text-orange-600`
        imageName = "/mechuser/check-sm.svg"
    }
    if (ServiceRequestTimeLines[2]?.title?.includes(value?.toLowerCase())) {
        className = `bg-green-100 text-green-600`
        imageName = "/mechuser/check-sm.svg"
    }
    if (ServiceRequestTimeLines[ServiceRequestTimeLines.length - 1]?.title?.includes(value?.toLowerCase())) {
        className = `bg-green-100 text-green-600`
        imageName = "/mechuser/check-sm.svg"
    }
    if (value?.toLowerCase() === 'rejected') {
        className = `text-[#de9893] bg-[#fef3f2]`
        imageName = '/mechuser/cancel.svg'
    }

    return (
        <div className={` px-4 py-1 flex items-center gap-2 rounded-full ${className}`}>
            {imageName ? <Imaged src={imageName} className="size-10" /> : ''}
            <div className="text-xs ">{value}</div>
        </div>
    )
}