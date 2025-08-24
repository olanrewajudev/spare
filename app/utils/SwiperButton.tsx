import React from 'react'
import { FaArrowLeftLong, FaArrowRightLong } from 'react-icons/fa6'
import { useSwiper } from 'swiper/react'

export default function SwiperButton() {
    const swiper = useSwiper();
    
    return (
        <div>
            <div className="absolute top-36 -left-0 z-10">
            <button
                onClick={() => swiper.slidePrev()}
                className="border border-black rounded-full text-xl p-3.5"> <FaArrowLeftLong /> </button>
            </div>
            <div className="absolute top-36 right-0 z-10">
            <button
                onClick={() => swiper.slideNext()}
                className="border border-black rounded-full text-xl p-3.5"> <FaArrowRightLong /> </button>
            </div>
        </div>
    )
}
