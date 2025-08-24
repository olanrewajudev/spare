import React from 'react'
import { Link } from 'react-router'

export default function Enterprises() {
  return (
        <div>
            <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
                <div className="text-center text-primary">Overview</div>
                <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                    <div className="text-center text-[2rem] font-bold">NSpare for Fleet-Based and Automotive Businesses</div>
                    <div className="text-center text-[1rem] text-[#82828a]">NSpare is a comprehensive automotive service platform developed by ANDSPARE TECHNICAL SOLUTIONS LTD, tailored for the Nigerian market. Built to streamline vehicle maintenance, emergency support, and spare part procurement, NSpare provides a seamless interface for both individual users and enterprise clients.
                        <div className="mt-3">Enterprise clients benefit from centralized control over vehicle servicing, real-time diagnostics, towing coordination, and a direct spare parts marketplace — all from one intuitive dashboard.</div>
                    </div>
                </div>

                <div className="font-semibold mt-4">Enterprise Use Case Scenarios</div>
                <div className="font-semibold mt-4">1. Fleet Management Companies</div>
                <div> <span className="font-semibold">Challenge:</span> Keeping large fleets operational with minimal downtime, handling breakdowns efficiently, and ensuring proper maintenance schedules.</div>
                <div className="font-semibold mt-3">NSpare Solution:</div>
                <div className='mt-3 ml-3'>On-Demand Mechanic Dispatch: Instantly connect to vetted mechanics nationwide for roadside or on-premise </div>repairs.

                <div className='mt-3 ml-3'>Scheduled Maintenance: Create and manage recurring maintenance plans per vehicle.</div>

                <div className='mt-3 ml-3'>Autopsy Reports: Receive detailed diagnostics before repairs are executed, promoting traNSparency and </div>informed approvals.

                <div className='mt-3 ml-3'>Spare Parts Access: Order certified parts within the app, reducing delays due to sourcing.</div>


                <div className="font-semibold mt-4">2. Logistics and Delivery Companies</div>
                <div> <span className="font-semibold">Challenge:</span> Vehicle downtime impacts delivery timelines, customer satisfaction, and operational costs.</div>
                <div className="font-semibold mt-3">NSpare Solution:</div>
                <div className='mt-3 ml-3'>24/7 Towing & Repair Access: Minimize delivery disruptions by immediately dispatching towing services.</div>

                <div className='mt-3 ml-3'>Fleet-Wide Visibility: Track service histories, repair status, and mechanic location from a central </div>enterprise portal.

                <div className='mt-3 ml-3'>Integration with Dispatch Systems: NSpare APIs can integrate with internal fleet or logistics management </div>systems.


                <div className="font-semibold mt-4">3. Insurance Companies</div>
                <div> <span className="font-semibold">Challenge:</span> Managing accident response, claim validation, and vehicle assessments efficiently.</div>
                <div className="font-semibold mt-3">NSpare Solution:</div>
                <div className='ml-3 mt-3'>Instant Incident Response: Direct towing and mechanic services to accident scenes.</div>

                <div className='ml-3 mt-3'>Repair Estimates & Reports: Leverage autopsy results and cost breakdowns for traNSparent claims </div>processing.

                <div className='ml-3 mt-3'>Preferred Partner Integration: Use the platform to route repairs to approved service providers or </div>in-network garages.


                <div className="font-semibold mt-4">4. Auto Dealerships & Service Centers</div>
                <div> <span className="font-semibold">Challenge:</span> Managing after-sales services, part replacements, and emergency support for customers.</div>
                <div className="font-semibold mt-3">NSpare Solution:</div>
                <div className='ml-3 mt-3'>Extended Support: Offer your customers extended warranty repairs and emergency roadside assistance via </div>NSpare.

                <div className='ml-3 mt-3'>Parts Ordering Portal: Streamline sourcing of genuine replacement parts directly from trusted vendors.</div>

                <div className='ml-3 mt-3'>White-Labeled Services: Use NSpare as your backend support engine, branded with your dealership name.</div>


                <div className="font-semibold mt-4">5. Government Agencies / Corporate Fleets</div>
                <div> <span className="font-semibold">Challenge:</span> Managing maintenance for high-volume official vehicles under budget and policy constraints.</div>
                <div className="font-semibold mt-3">NSpare Solution:</div>
                <div className='ml-3 mt-3'>Audit-Friendly Maintenance Logs: Generate real-time reports and service histories.</div>

                <div className='ml-3 mt-3'>Cost Monitoring: Track spending per vehicle and per service request.</div>

                <div className='ml-3 mt-3'>Verified Technicians: Rely on a pool of verified, background-checked professionals across Nigeria.</div>


                <div className="font-semibold mt-5">Key Enterprise Features</div>
                <div className='mb-3'>Centralized Admin Dashboard</div>

                <div className='mb-3'>Service Scheduling & Tracking</div>

                <div className='mb-3'>Detailed Mechanic Autopsy Reports</div>

                <div className='mb-3'>In-App Procurement of Spare Parts</div>

                <div className='mb-3'>Real-Time GPS Tracking of Mechanic or Tow Truck</div>

                <div className='mb-3'>Custom API Access for Enterprise Integration</div>

                <div className='mb-3'>Service Level Agreements (SLA) & Priority Support</div>


                <div className="font-semibold mt-5">Benefits for Enterprises</div>
                <div className='mb-3'>Reduced Downtime</div>

                <div className='mb-3'>Lower Operational Costs</div>

                <div className='mb-3'>Improved Vehicle Lifespan</div>

                <div className='mb-3'>Better Data for Budgeting & Planning</div>

                <div className='mb-3'>Streamlined Maintenance Workflow</div>

                <div className='mb-3'>Nationwide Service Reach</div>


                <div className="font-semibold mt-5">Availability</div>
                NSpare will launch in 2025 and will be available on:
                <div>Android</div>

                <div>iOS</div>

                <div>Web Browsers</div>

                Enterprise clients can sign up for early access, partnership discussions, and API documentation by contacting <a href="mailto:info@andspare.com" rel="noreferrer" target="_blank" className="underline text-blue-600">info@andspare.com</a> .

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
