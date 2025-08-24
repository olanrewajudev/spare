import React from 'react'
import { Link } from 'react-router'

const NSpareJourney = () => {
    return (
        <div className="bg-grayed">
            <div className="flex items-center justify-center flex-col py-20 w-11/12 mx-auto lg:w-10/12 gap-7">
                <div className="font-semibold text-3xl lg:text-4xl text-center">Start your NSpare journey now</div>
                <div className="text-center text-slate-500 w-10/12 lg:w-3/5 text-xl font-light">Sign up now to access affordable repair services, genuine spare parts, and traNSparent transactions.</div>
                <div className="mt-3">
                    <Link to={'/signup'} className='bg-primary py-3 px-5 rounded-lg text-white text-sm'>Sign up</Link>
                </div>
            </div>
        </div>
    )
}

export default NSpareJourney