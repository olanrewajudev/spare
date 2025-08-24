import React from 'react'
import { Link } from 'react-router'

export default function Career() {
    return (
        <div>
            <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
                <div className="text-center text-primary">Work with us at NSpare</div>
                <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                    <div className="text-center text-[2rem] font-bold">Join the NSpare Team</div>
                    <div className="text-center font-bold text-[1rem] text-[#82828a]">Drive Innovation. Fix the Future.</div>
                    <div className="text-center text-[1rem] text-[#82828a]">At NSpare, we’re transforming how Nigerians care for their vehicles. From on-demand mechanic and towing services to a reliable online spare parts marketplace, we’re building a platform that brings convenience, trust, and traNSparency to auto care across Nigeria.</div>
                </div>
            </div>
            <div className="bg-[#F9FAFB]">
                <div className='w-11/12 lg:w-10/12 mx-auto  mt-16 border-t py-[6rem]'>
                    <div className="text-center text-primary">Ready to roll with us?</div>
                    <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                        <div className="text-center text-[2rem] font-bold">We’d still love to hear from you!</div>
                        <div className="text-center text-[1rem] text-[#82828a]">Send your CV and a short note about your interest in NSpare to</div>
                        <div className="text-center -mt-3 text-[1rem] text-[#82828a]">info@andspare.com.</div>
                    </div>
                </div>
            </div>

            <div className="w-full mt-14 ">
                <div className="flex flex-col md:flex-row w-11/12 mx-auto gap-5 items-center justify-between">
                    <div className="flex flex-col gap-1">
                        <h1 className='text-[1.5rem] font-bold'>Start your NSpare journey today</h1>
                        <p className='text-[1rem] text-[#82828a]'>Join over 4,000+ startups already growing with Untitled.</p>
                    </div>
                    <Link to="/signup" className='mainbg px-4 py-2 rounded-md text-white'>Get started</Link>

                </div>
                <hr className='w-11/12 mx-auto my-16' />
            </div>
        </div>
    )
}
