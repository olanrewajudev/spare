
import Imaged from '~/utils/Imaged'
import { FaqQuestions } from '~/utils/pageUtils'
import React, { useState } from 'react'
import { Link } from 'react-router'

const FAQs = () => {
    const [activefaq, setActivefaq] = useState(0)
    const hadleActiveFaq = (val: number) => {
        if (val !== activefaq) {
            setActivefaq(val)
        } else {
            setActivefaq(0)
        }
    }
  return (
    <div className="w-11/12 mx-auto lg:w-10/12">
        <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-10/12 gap-7">
                        <div className="font-semibold text-3xl lg:text-4xl text-center">Frequently asked questions</div>
                        <div className="text-center text-slate-500 w-10/12 lg:w-3/5 text-xl font-light">Everything you need to know about the product and billing.</div>
                    </div>
                    <div className="w-full max-w-3xl mx-auto">
                        {FaqQuestions.map((item: {title: string, img1: string, img2: string, content: string}, index: number) => (
                            <div className="border-b last:border-none transition-all" key={index}>
                                <div className="grid grid-cols-5 py-6">
                                    <div className="col-span-4 text-lg">{item.title}</div>
                                    <div
                                        onClick={() => hadleActiveFaq(index + 1)}
                                        className="w-fit ml-auto cursor-pointer"> <Imaged src={activefaq === (index + 1) ? item.img1 : item.img2} className="size-10" /> </div>
                                </div>
                                {activefaq === (index + 1) && <div className="font-light text-slate-500 leading-6 mb-10">{item.content}</div>}
                            </div>
                        ))}
                    </div>
                    <div className="bg-grayed rounded-2xl">
                        <div className="flex items-center justify-center flex-col py-10 w-11/12 mx-auto lg:w-10/12 gap-7">
                            <Imaged src="/images/av4.svg" className='w-32 h-full' />
                            <div className="text-2xl text-center">Still have questions?</div>
                            <div className="text-center text-slate-500 lg:w-10/12 text-xl font-light">Can’t find the answer you’re looking for? Please chat to our friendly team.</div>
                            <div className="mt-3">
                                <Link to={'/signup'} className='bg-primary py-3 px-5 rounded-lg text-white text-sm'>Get in touch</Link>
                            </div>
                        </div>
                    </div>
    </div>
  )
}

export default FAQs