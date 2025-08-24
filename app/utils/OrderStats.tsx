import { OrderTimeLines } from "./pageUtils";

import checkSm from "/mechuser/check-sm.svg"
import loadImg from "/mechuser/loader.svg"

export const OrderStats = (value: string) => {
    let className, imageName, rounds;
    if ([OrderTimeLines[0]?.toLowerCase(),  OrderTimeLines[2]?.toLowerCase()].includes(value?.toLowerCase())) {
        className = `bg-[#fffaeb] text-[#b9825e]`
        imageName = loadImg;
        rounds = "bg-[#b9825e]"
    }
    if ([OrderTimeLines[1]?.toLowerCase()].includes(value?.toLowerCase())) {
        className = `bg-gray-100 text-gray-700`
        imageName = loadImg
        rounds ="bg-gray-700"
    }
    if (value?.toLowerCase() === OrderTimeLines[4]?.toLowerCase()) {
        className = `bg-red-100 text-red-700`
        imageName = checkSm
        rounds = "bg-red-700"
    }
    if ([OrderTimeLines[3]?.toLowerCase(), OrderTimeLines[5]?.toLowerCase()].includes(value?.toLowerCase())) {
        className = `bg-green-100 text-green-700`
        imageName = checkSm
        rounds ="bg-green-700"
    }

    return (
        <div className={` px-4 py-1 w-fit flex items-center gap-2 rounded-full ${className}`}>
            <div>
                <div className={`${rounds} size-2 rounded-full`}></div>
            </div>
            <div className="text-xs font-bold">{value}</div>
        </div>
    )
}