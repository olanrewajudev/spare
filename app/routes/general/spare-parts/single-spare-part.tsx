

import NspareJourney from '~/components/general/NspareJourney'
import { localCart, NairaSign } from '~/utils/functions'
import { batteries, options } from '~/utils/pageUtils'
import React, { Suspense, useEffect, useState } from 'react'
import { CiHome } from 'react-icons/ci'
import { FaStar } from 'react-icons/fa6'
import { IoChevronForwardOutline } from "react-icons/io5";
import { BsCart2 } from "react-icons/bs";
import Imaged from '~/utils/Imaged'
import { useQuery } from '@tanstack/react-query'
import { Apis, clientFetchUrl } from '~/services/Apis'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
import { dispatchCarts } from '~/lib/reducer'
import { Modal } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import LeaveProductReview from '~/components/general/LeaveProductReview'
import Slider from 'react-slick'
import { Link, useParams } from 'react-router'
import type { cartProps, sparePartsProps, VendorOrderProps } from 'global'

function SampleNextArrow(props: {className?: string, style?: any, onClick?: () => void}) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "red" }}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props: {className?: string, style?: any, onClick?: () => void}) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style, display: "block", background: "green" }}
      onClick={onClick}
    />
  );
}


  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ],
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
  

export default function SparepartsSlug() {
  const [active, setActive] = useState(options[0].title)
  const { slug } = useParams()
  const [activeImage, setActiveImage] = useState('')
  const dispatch = useDispatch()
  const carts = localStorage.getItem(localCart) ? JSON.parse(localStorage.getItem(localCart) || '[]') : []
  const [currentCart, setCurrentCart] = useState(null)
  const [opened, { open, close }] = useDisclosure(false);
  const [others, setOthers] = useState<sparePartsProps[]>([])


  const selectActive = (i: string) => {
    setActive(i)
  }

  useEffect(() => {
    (() => {
      let cartData = JSON.parse(localStorage.getItem(localCart) ||'[]')
      if (!cartData) {
        localStorage.setItem(localCart, JSON.stringify([]))
      }
    })()
  }, [])

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['single-marketplace-vendor-spare-parts'],
    queryFn: async () => {
      const [response, response2] = await Promise.all([
        clientFetchUrl(`${Apis.marketplace.spare_parts}${slug}/`),
        clientFetchUrl(Apis.marketplace.spare_parts)
      ])
      setOthers(response2?.results)
      setActiveImage(response.media[0])
      if (carts && carts?.length > 0) {
        const itemData = carts.find((ele: cartProps) => ele.id === response.id)
        setCurrentCart(itemData ?? null)
      }
      return response
    }
  })

  function OpenModals() {
    const details = {
      ...data,
      cartQuantity: 1
    }
    const newCart = [...carts, details]
    dispatch(dispatchCarts(newCart))
    localStorage.setItem(localCart, JSON.stringify(newCart))
    setCurrentCart(details)
    return open()
  }

  if (isLoading) return (
    <div>Loading....</div>
  )


  return (
    <>
      <Modal opened={opened} onClose={close} withCloseButton={false}>
        <div className='w-full'>
          <div className="size-20 mx-auto mt-5 relative">
            <Imaged src="/spare-parts/good.svg"className="size-full" />
          </div>
          <div className="text-center my-5">Spare part added to cart</div>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-3 text-xs">
            <Link to="/spare-parts" className="border border-primary text-primary py-3 px-4 rounded-md text-center">Go to homepage</Link>
            <Link to="/spare-parts/cart" className="border bg-primary text-white py-3 px-4 rounded-md text-center">Go to cart</Link>
          </div>
        </div>
      </Modal>
      <div className='w-full mt-10 '>
        <div className="w-11/12 mx-auto lg:flex items-start gap-4 pb-6">
          <div className=" lg:w-1/2 mt-5">
            <div className="flex w-3/4 mr-auto items-center justify-between text-sm">
              <Link to={`/`}><CiHome className='text-xl cursor-pointer' /></Link>
              <div className="text-xl text-slate-300">/</div>
              <Link to={`/spare-parts`} className='truncate'>All Spare parts</Link>
              <div className="text-xl text-slate-300">/</div>
              <h1 className='capitalize truncate'>{data?.name}</h1>
            </div>

            <div className="w-full flex flex-col items-left mt-4 gap-4">
              <h1 className='capitalize'>{data?.name}</h1>
              <div className="flex items-start  gap-3">
                <p className='font-bold text-[2rem]'>{NairaSign}{Math.floor(data?.price)?.toLocaleString()}</p>
                {data?.key_features?.warranty && <div className="px-3 text-sm font-bold rounded-full main py-1 bg-[#eaecf5]"> {data?.key_features?.warranty}</div>}
              </div>
            </div>

            <div className="flex  items-center gap-2 w-full mt-4">
              <div className={` bg-[#e6f8ef] flex items-center gap-2  px-2 rounded-full w-fit py-1 `}>
                <div className={` bg-green-500  text-3xl shadow-sm w-2 h-2 rounded-full`}></div>
                <div className={`${data?.in_stock ? 'text-green-600' : 'text-red-600'}  font-light text-xs`}>{data?.in_stock ? 'Available' : 'Not Available'}</div>
              </div>
              <div className="flex items-center mr-2">
                <p className='md:text-sm text-xs'>{data?.brand}</p>
              </div>
              <div className="text-slate-300 text-xl">|</div>
              {data?.in_stock && <div className="flex items-center gap-3 text-xs">
                {/* <div className=' text-slate-500'>{item?.brand} - </div> */}
                <div className=' text-slate-500'>{data?.quantity_in_stock} in stock</div>
              </div>}
              <div className="flex items-center ml-2">
                {new Array(data?.product_reviews?.length).fill(0).map((ele, i) => <FaStar key={i} className={`text-orange-400 `} />)}
              </div>
              <p className='md:text-sm text-xs'>(4.8) stars .</p>
              <p className='md:text-sm text-xs'>{data?.product_reviews?.length} reviews</p>

            </div>

            <div className="mt-5 text-md lg:text-md whitespace-pre-wrap">
              {data?.description}
            </div>
            <div
              onClick={() => currentCart ? toast.warning('Spare part already added to cart') : OpenModals()}
              className={`flex items-center gap-1 my-5 cursor-pointer ${currentCart ? 'bg-primary/50' : 'bg-primary'} md:w-1/3 rounded-md text-center justify-center text-white px-3 py-2.5`}>
              <BsCart2 />
              <button>{currentCart ? 'Added to Cart' : 'Add to cart'}</button>
            </div>
            <h3 className='text-[1rem] font-semibold mb-3'>Product Details</h3>
            <div className="flex w-fit items-center border h-10 justify-center rounded-md">
              {options.map((item, i) => (
                <div onClick={() => selectActive(item.title)} key={i} className={`w-fit px-3 ${i === 0 ? 'rounded-s-md' : 'rounded-e-md'}  py-2 text-sm md:text-[14px] ${active === item.title && 'mainbg  text-white'}  cursor-pointer `}>{item.title}</div>
              ))}
            </div>
            <div className="w-full rounded-xl py-3 px-5 border mt-4">
              {active === options[0].title && <>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Material - {data?.key_features?.material}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Position - {data?.key_features?.position}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Noise reduction - {data?.key_features?.noise_reduction === 'true' ? 'YES' : 'NO'}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Dust reduction - {data?.key_features?.dust_reduction === 'true' ? 'YES' : 'NO'}</span>
                </div>
              </>}
              {active === options[1].title && <>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Width - {data?.specifications?.width}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Length - {data?.specifications?.length}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Thickness - {data?.specifications?.thickness}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>Matrterial Code - {data?.specifications?.material_code}</span>
                </div>
                <div className="px-2 py-3 flex items-center gap-3">
                  <div className="size-5 rounded-full border border-zinc-400"></div>
                  <span>OEM Part Number - {data?.specifications["oem part_number"]}</span>
                </div>
              </>}
            </div>
            <div className="font-semibold pt-4 pb-8">You may also like</div>

            <div className="slider-container relative">
              <Slider {...settings}>
                {others?.length > 0 && others?.map((item, i) => (
                  <Link to={`/spare-parts/${item?.slug}`} className="mx-auto w-[90%] bg-[#f9fafb] h-full py-4 rounded-md" key={i}>
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      {item.media?.length > 0 && <div className="rounded-full">
                        <Imaged src={item.media[0]} width={100} height={100} alt="NSpare" />
                      </div>}
                      <h1 className='text-[1rem] text-[#848991] capitalize'>{item?.name}</h1>
                      <div className="flex items-center gap-2">
                        <p className='text-[.8rem] font-bold'>{NairaSign}{Number(item.price)?.toLocaleString()}</p>
                        <Imaged src={`/spare-parts/frame.svg`} width={20} height={20} alt="NSpare" />
                      </div>

                    </div>
                  </Link>
                ))}
              </Slider>
            </div>
          </div>
          <div className=" md:w-1/2  mt-3">
            <div className="w-11/12 mx-auto">
              {activeImage && <div className="flex w-full flex-col items-center  relative">
                <Imaged width={600} height={200} className=' rounded-md h-[30rem]' src={activeImage} alt='NSpare' />
              </div>}
              <div className="scrollbar mt-3 flex items-center justify-between overflow-x-auto whitespace-nowrap">
                {data?.media?.map((ele: string, i: number) => (
                  ele && <div onClick={() => setActiveImage(ele)} className="flex-shrink-0 cursor-pointer" key={i}>
                    <Imaged src={ele} width={100} height={100} alt="NSpare" className='rounded-md p-2 object-cover' />
                  </div>
                ))}
              </div>
              <div className="w-full border-t pt-3 mt-3">
                <LeaveProductReview slug={slug || ''} refetch={refetch} />
                <div className="">
                  {data?.product_reviews?.map((item: VendorOrderProps["product_reviews"], index: number) => (
                    <div key={index}>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-2">
                          <div className="size-10 relative">
                            <Imaged src={`${item?.user?.profile_image}`}className={'rounded-full object-cover'} />
                          </div>
                          <div className="flex items-start flex-col">
                            <h2>{item?.user?.first_name} {item?.user?.last_name}</h2>
                            <p className='text-zinc-400 text-sm'>{item?.product?.name}</p>
                          </div>
                        </div>
                        <div className="md:flex items-center gap-6">
                          <div className="flex items-center">
                            {new Array(item.rating).fill(0).map((ele, j) => (
                              <FaStar className={`text-[#fdb022]`} key={j} />
                            ))}
                          </div>
                          <div className='text-zinc-400'>{item.rating}</div>
                        </div>
                      </div>

                      <div className='my-5 whitespace-pre-wrap'>“{item.review}”</div>
                    </div>
                  ))}
                </div>
              </div>
              <h1 className='font-semibold mb-3 border-t pt-3'>Seller return policy</h1>
              <p className='my-5 border-b pb-3'>At {data?.vendor?.name}, our service policy on NSpare prioritizes transparency and customer satisfaction, ensuring a seamless experience. With our commitment to excellence, we guarantee reliable and professional automotive care for all our customers.</p>
            </div>
          </div>
        </div>

        <NspareJourney />
      </div>
    </>
  )
}

