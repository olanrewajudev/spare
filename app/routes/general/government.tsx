import React from 'react'
import { Link } from 'react-router'

export default function Government() {
  return (
    <div>
      <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
        <div className="text-center text-primary">Overview</div>
        <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
          <div className="text-center text-[2rem] font-bold">Government Partnership with NSpare – Enhancing Road Safety, Job Creation, and Technological Innovation in Nigeria</div>
          <div className="text-center text-[1rem] text-[#82828a]">NSpare is an on-demand mechanic and towing service app developed by ANDSPARE TECHNICAL SOLUTIONS LTD, designed to serve Nigerian vehicle owners. It also includes a spare part marketplace, enabling customers to purchase genuine auto parts following a mechanic's diagnosis (autopsy). As the app prepares for launch in 2025 across Android, iOS, and web platforms, it presents multiple partnership and regulatory engagement opportunities for Nigerian government agencies.</div>
        </div>

        <div className="font-semibold mt-6">Use Case Objectives:</div>
        <div className='ml-3 mt-3'>Enhance road safety through fast response to vehicle breakdowns.</div>

        <div className='ml-3 mt-3'>Support the digital economy by promoting a local automotive tech solution.</div>

        <div className='ml-3 mt-3'>Enable job creation in the informal mechanic sector through digital onboarding.</div>

        <div className='ml-3 mt-3'>Strengthen transport regulation via structured and traceable service delivery.</div>

        <div className='ml-3 mt-3'>Facilitate public-private partnerships to address urban mobility and vehicle maintenance challenges.</div>


        <div className="font-semibold mt-6">Target Government Stakeholders:</div>
        <div className='ml-3 mt-3'>Federal Road Safety Corps (FRSC): For integration on emergency response coordination.</div>

        <div className='ml-3 mt-3'>Ministry of Transportation: For transport policy and operational compliance.</div>

        <div className='ml-3 mt-3'>National Automotive Design and Development Council (NADDC): For synergy in spare parts regulation and vehicle inspection.</div>

        <div className='ml-3 mt-3'>Small and Medium Enterprises Development Agency of Nigeria (SMEDAN): To support auto technicians and local parts dealers.</div>

        <div className='ml-3 mt-3'>National Information Technology Development Agency (NITDA): For digital transformation initiatives.</div>


        <div className="font-semibold mt-6">Potential Government Benefits:</div>
        <div className="font-semibold ml-3 mt-2">Road Safety & Emergency Response-</div>

        <div className='ml-3 mt-3'>Collaborate with FRSC for instant dispatch of towing services to prevent road obstruction and secondary accidents.</div>

        <div className='ml-3 mt-3'>Real-time breakdown reporting and data analytics to monitor traffic patterns and accident-prone areas.</div>

        <div className="font-semibold mt-3">Regulation & Compliance:</div>

        <div className='ml-3 mt-3'>Standardized mechanic services with verified technicians to ensure safety compliance.</div>

        <div className='ml-3 mt-3'>Mechanic ID verification and digital records improve traNSparency in road-worthiness diagnostics.</div>

        <div className="font-semibold mt-3">Employment & Economic Growth:</div>

        <div className='ml-3 mt-3'>Formalization of the informal mechanic workforce with digital onboarding and tracking.</div>

        <div className='ml-3 mt-3'>New jobs created in logistics, towing, customer service, and technical support.</div>

        <div className="font-semibold mt-3">Revenue Generation:</div>

        <div className='ml-3 mt-3'>Opportunities for tax revenue through in-app transaction documentation and business registrations.</div>

        <div className='ml-3 mt-3'>Government licensing of verified towing operators and spare part dealers.</div>

        <div className="font-semibold mt-3">Smart City & Innovation:</div>

        <div className='ml-3 mt-3'>Data-sharing agreements to power smart mobility planning.</div>

        <div className='ml-3 mt-3'>Encouraging local technology solutions in the automotive sector.</div>


        <div className="font-semibold mt-3">Implementation Ideas:</div>
        <div className='ml-3 mt-3'>Establish public-private task force for urban mobility and vehicle safety powered by NSpare's data.</div>

        <div className='ml-3 mt-3'>Enable access to government grants or innovation funds to support NSpare's scaling.</div>

        <div className='ml-3 mt-3'>Partner with vocational and technical institutions to integrate auto repair certification through the platform.</div>

        <div className='ml-3 mt-3'>Create a towing and mechanic service license registry monitored through the app.</div>


        <div className="font-semibold mt-3">Conclusion:</div>
        <div>NSpare offers the Nigerian government a unique opportunity to integrate digital innovation into national transportation infrastructure, support local entrepreneurship, and improve public safety. By collaborating with ANDSPARE TECHNICAL SOLUTIONS LTD, the government can foster inclusive economic development while advancing its smart mobility agenda.</div>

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
    </div>
  )
}
