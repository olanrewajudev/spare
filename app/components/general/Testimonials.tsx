

import { Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaStar } from 'react-icons/fa6'
import { Testimonials } from '~/utils/pageUtils';
import SwiperButton from '~/utils/SwiperButton';
import Imaged from '~/utils/Imaged';


export default function TestimonialsComponent() {
    return (
        <>

            <div className="">
                <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-10/12 gap-7">
                    <div className="font-semibold text-3xl lg:text-4xl text-center">Customer testimonials</div>
                        <div className="text-center text-slate-500 lg:w-10/12 text-xl font-light">Real testimonials from satisfied customers highlighting their positive experiences with NSpare</div>
                </div>
                <div className="w-11/12 mx-auto lg:w-10/12">
                    <Swiper
                        spaceBetween={1}
                        navigation={{
                            nextEl: '.swiper-button-next',
                            prevEl: '.swiper-button-prev',
                        }}
                        loop={true}
                        pagination={{
                          clickable: true,
                        }}
                        modules={[Keyboard, Navigation, Pagination]}
                        breakpoints={{
                            600: {
                                slidesPerView: 1,
                                slidesPerGroup: 2,
                            },
                            769: {
                                slidesPerView: 2,
                                slidesPerGroup: 2,
                            },
                            992: {
                                slidesPerView: 3,
                                slidesPerGroup: 2,
                            },
                        }}
                    >
                        {Testimonials.map((item: any, index: any) => (
                            <SwiperSlide key={index}>
                                <div className="bg-[#F9FAFB] py-[2rem] mx-auto w-11/12 lg:w-10/12 px-[1.5rem]">
                                    <div className="flex items-center mb-7">
                                        {new Array(5).fill(0).map((ele, i) => (
                                            <FaStar key={i} className={`${i + 1 <= item.stars ? 'text-orange-400' : 'text-slate-400'}`} />
                                        ))}
                                    </div>
                                    <div className="text-xs font-light mb-7">{item.content}</div>
                                    <div className="flex items-center gap-2">
                                        <div className=""> <Imaged src={`${item.img}`} style={{width: "45px", height: "100%"}} /> </div>
                                        <div className="">
                                            <div className="font-bold">{item.name}</div>
                                            <div className="">{item.status}</div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                        <SwiperButton />
                    </Swiper>
                </div>

                {/* <button className="border border-black rounded-full arrow-left arrow text-xl p-3.5"> <FaArrowLeftLong /> </button>
                        <button className="border border-black rounded-full arrow-right arrow text-xl p-3.5"> <FaArrowRightLong /> </button> */}
            </div>
        </>
    )
}
