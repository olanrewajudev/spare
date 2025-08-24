import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import React from 'react'
import { Link } from 'react-router'

export default function ContactForm() {
    return (
        <div>
            <div className="grid grid-cols-2 gap-3">
                <Forminput label="First name" placeholder={"First name"} />
                <Forminput label="Last name" placeholder={"First name"}/>
            </div>
            <Forminput label="Email" placeholder={"you@company.com"}/>
            <Forminput label="Dial" formtype='phone' placeholder={"000 0000 0000"} />
            <Forminput label={'Message'} formtype="textarea" />
            <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md border border-slate-300"></div>
                <div className="text-zinc-600">You agree to our friendly <Link to="/privacy-policy" className='underline'>privacy policy.</Link> </div>
            </div>
            <Formbutton title="Send message" />
        </div>
    )
}
