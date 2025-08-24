import React from 'react'
import { Link } from 'react-router'

export default function Startup() {
  return (
    <div>
            <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
                <div className="text-center text-primary">Overview</div>
                <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                    <div className="text-center text-[2rem] font-bold">Start Ups for NSpare</div>
                    <div className="text-center text-[1rem] text-[#82828a]">NSpare, developed by ANDSPARE TECHNICAL SOLUTIONS LTD, is an innovative auto-tech platform redefining the vehicle maintenance and repair ecosystem in Nigeria. Designed as a mobile and web application, NSpare connects vehicle owners with certified mechanics and towing services on-demand, while also offering a dedicated spare parts marketplace. The platform is currently under development and scheduled for launch in 2025 across Android, iOS, and Web.</div>
                </div>
                
                <div className="font-semibold mt-5">Problem Statement</div>
                <div className='ml-3 mt-3'> Many Nigerian vehicle owners face uncertainty and delays when trying to find reliable mechanics.</div>

                <div className='ml-3 mt-3'> The informal auto-repair sector lacks traNSparency, professionalism, and pricing standardization.</div>

                <div className='ml-3 mt-3'> Spare parts sourcing is often time-consuming, unreliable, and prone to counterfeit issues.</div>

                <div className='ml-3 mt-3'> Emergency breakdowns are poorly managed due to limited towing service availability and coordination.</div>


                <div className="font-semibold mt-5">Target Users</div>
                <div className='ml-3 mt-3'>Private Vehicle Owners seeking dependable and fast car repairs.</div>

                <div className='ml-3 mt-3'>Fleet Operators (e.g., logistics firms, ride-hailing drivers) needing streamlined repair and maintenance workflows.</div>

                <div className='ml-3 mt-3'>Auto Mechanics looking for more clients and easy access to spare parts.</div>

                <div className='ml-3 mt-3'>Parts Suppliers wanting a trusted platform to reach verified buyers.</div>


                <div className="font-semibold mt-5">Key Features</div>
                <div className='ml-3'><div className='font-semibold mt-3'>On-Demand Mechanic Booking</div>
                Users can request a nearby certified mechanic to diagnose and repair their vehicle at their preferred location. </div>

                <div className='ml-3'><div className='font-semibold mt-3'>Vehicle Diagnosis (Autopsy)</div>
                Mechanics conduct a digital diagnostic or manual inspection to identify issues and recommend fixes. </div>

                <div className='ml-3'><div className='font-semibold mt-3'>Integrated Spare Part Marketplace</div>
                Users can purchase genuine parts through the app based on the mechanic’s diagnosis. </div>

                <div className='ml-3'><div className='font-semibold mt-3'>Towing Services</div>
                NSpare provides access to emergency towing services with real-time tracking and location support. </div>

                <div className='ml-3'><div className='font-semibold mt-3'>User Reviews and Mechanic Ratings</div>
                Builds trust by allowing customers to review services and rate mechanics. </div>

                <div className='ml-3'><div className='font-semibold mt-3'>Secure Payments and Service Records</div>
                Digital receipts, payment logs, and service history are stored for traNSparency and reference. </div>


                <div className="font-semibold mt-5">Business Value for Startups</div>
                <div className="mt-3 ml-3"><span className='font-semibold'>Market Opportunity</span>: Nigeria has over 12 million registered vehicles; the need for reliable, tech-driven automotive services is massive and growing.</div>

                <div className="mt-3 ml-3"><span className='font-semibold'>Scalability</span>: The model can expand into other African markets with similar informal auto service challenges.</div>

                <div className="mt-3 ml-3"><span className='font-semibold'>Revenue Streams</span>: Service commissions, spare parts sales, subscriptions for premium services, and B2B fleet partnerships.</div>

                <div className="mt-3 ml-3"><span className='font-semibold'>Platform Ecosystem</span>: Creates a circular economy around diagnostics, repairs, parts sales, and vehicle recovery—all within one app.</div>

                <div className="mt-3 ml-3"><span className='font-semibold'>Partnership Potential</span>: High potential for integration with insurance providers, auto dealers, and logistics platforms.</div>


                <div className="font-semibold mt-5">Why It Matters</div>
                NSpare isn't just a mechanic app—it’s a complete vehicle service ecosystem. By digitizing and organizing the fragmented auto-repair industry in Nigeria, NSpare is unlocking trust, speed, and convenience for every driver on the road.

                <div className="w-full mt-14 border-b mb-3 pb-3">
                    <div className="flex flex-col md:flex-row w-11/12 mx-auto gap-5 items-center justify-between">
                        <div className="flex flex-col gap-1">
                            <h1 className='text-[1.5rem] font-bold'>Start your NSpare journey today</h1>
                            <p className='text-[1rem] text-[#82828a]'>Join over 4,000+ startups already growing with Untitled.</p>
                        </div>
                        <Link to="/signup" className='mainbg px-4 py-2 rounded-md text-white'>Get started</Link>

                    </div>
                </div>
            </div>
        </div>
  )
}
