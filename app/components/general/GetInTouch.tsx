import React from 'react'
import ContactForm from './ContactForm'
import { FooterContacts } from '~/utils/pageUtils'
import Imaged from '~/utils/Imaged'

const GetInTouch = () => {
    return (
        <div className="w-11/12 mx-auto lg:w-10/12 my-20 ">
            <div className="border-b pb-20 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="mt-10">
                        <div className="font-semibold text-3xl lg:text-4xl">Get in touch</div>
                        <div className="mb-10 text-slate-500 lg:w-10/12 text-xl font-light">Our friendly support team would love to hear from you.</div>
                        <ContactForm />
                    </div>
                    <div>
                        <Imaged src="/images/contact.svg"className="size-full" />
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center flex-col gap-6">
                <div className="text-primary text-xs font-semibold">Contact us</div>
                <div className="font-semibold text-3xl lg:text-4xl text-center">Drive with NSpare’s support</div>
                <div className="text-center text-slate-500 w-10/12 lg:w-3/5 text-xl font-light">Our friendly team is always here to get you through any issue you may have.</div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-20">
                {FooterContacts.map((item: any, index: any) => (
                    item.link ?
                        <a href={`${item.link}`} rel="noreferrer" target="_blank" key={index}>
                            <div className="flex items-center justify-center flex-col gap-2">
                                <Imaged src={item.img} className='w-16 h-full' />
                                <div className="font-semibold capitalize">{item.title}</div>
                                <div className="text-zinc-500 text-sm text-center">{item.content1}</div>
                                <div className="text-primary font-medium text-center text-sm">{item.content2}</div>
                            </div>
                        </a> :
                        <div className="flex items-center justify-center flex-col gap-2" key={index}>
                            <Imaged src={item.img} className="w-16 h-full" />
                            <div className="font-semibold capitalize">{item.title}</div>
                            <div className="text-zinc-500 text-sm text-center">{item.content1}</div>
                            <div className="text-primary font-medium text-center text-sm">{item.content2}</div>
                        </div>
                ))}
            </div>
        </div>
    )
}

export default GetInTouch