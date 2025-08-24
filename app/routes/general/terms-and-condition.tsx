import React from 'react'
import { Link } from 'react-router'

export default function TermsAndCondition() {
  return (
    <>
      <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
        <div className="text-center text-primary">Effective Date: 29 April 2025</div>
        <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
          <div className="text-center text-[2rem] font-bold">Terms and Conditions</div>
          <div className="text-center text-[1rem] text-[#82828a]">Welcome to NSpare, a product of ANDSPARE TECHNICAL SOLUTIONS LTD ("we", "our", or "us"). These Terms and Conditions ("Terms") govern your access to and use of the NSpare mobile and web applications (collectively, the "Platform"), including all content, features, and services offered through the Platform.
            By accessing or using the Platform, you agree to be bound by these Terms. If you do not agree, please do not use the Platform.</div>
        </div>


        <div className="font-semibold mt-10">1. Eligibility</div>
        You must be at least 18 years old to use the NSpare Platform. By using the Platform, you represent and warrant that:
        <div> - You are at least 18 years of age.</div>

        <div> - You have the legal capacity to enter into a binding agreement.</div>

        <div> - You will comply with these Terms and all applicable laws and regulations.</div>


        <div className="mt-5 font-semibold">2. Services Offered</div>
        NSpare provides the following services:
        <div> - On-demand mechanic services.</div>

        <div> - Towing services.</div>

        <div> - Vehicle diagnostics ("Autopsy").</div>

        <div> - Auto spare parts marketplace.</div>

        <div> - Scheduling and payment interface for services rendered.</div>

        All services are provided by vetted and independent technicians or partners who are responsible for their actions and performance.

        <div className="mt-5 font-semibold">3. User Accounts</div>
        To access certain features, you may be required to create an account. You agree to:
        <div> - Provide accurate and complete information during registration.</div>

        <div> - Keep your login credentials confidential.</div>

        <div> - Notify us immediately of any unauthorized use of your account.</div>

        <div> - You are responsible for all activity conducted through your account.</div>

        <div className="mt-5 font-semibold">4. Booking & Payments</div>
        <div> - Users can request services via the app or website.</div>

        <div> - Payment must be made via the approved payment channels provided on the Platform.</div>

        <div> - Prices listed are subject to change based on market conditions or service complexity.</div>

        <div> - NSpare may apply service charges or booking fees, which will be disclosed prior to confirmation.</div>


        <div className="mt-5 font-semibold">5. Cancellations & Refunds</div>
        You may cancel a service request before the mechanic is dispatched. Cancellations after dispatch <div> - may incur a cancellation fee.</div>

        <div> - Refunds for failed or incomplete services will be handled on a case-by-case basis.</div>

        <div> - Refunds for spare parts will only be honored if the part is unused and returned within the stated return window.</div>



        <div className="mt-5 font-semibold">6. Responsibilities of Users</div>
        By using NSpare, you agree to:
        <div> - Provide accurate vehicle information during booking.</div>

        <div> - Ensure safe and appropriate access for the mechanic or tow operator.</div>

        <div> - Not use the Platform for illegal or unauthorized purposes.</div>


        <div className="mt-5 font-semibold">7. Responsibilities of Service Providers</div>
        Service providers listed on NSpare are:
        <div> - Independently contracted professionals.</div>

        <div> - Responsible for ensuring quality, safety, and completeness of services rendered.</div>

        <div> - Required to act professionally and ethically in their dealings with users.</div>


        <div className="mt-5 font-semibold">8. Warranties & Disclaimers</div>
        We provide the Platform "as is" and "as available" without any warranties, express or implied. We do not guarantee:
        <div> - That services will meet your specific expectations.</div>

        <div> - That any defects will be corrected immediately.</div>

        <div> - That our Platform will be uninterrupted or error-free.</div>

        We do not accept responsibility for damages resulting from the actions of independent service providers.


        <div className="mt-5 font-semibold">9. Limitation of Liability</div>
        To the maximum extent permitted by law, ANDSPARE TECHNICAL SOLUTIONS LTD shall not be liable for:
        <div> - Any indirect, incidental, or consequential damages.</div>

        <div> - Loss of vehicle use, data, or profits.</div>

        <div> - Any damage or issues caused by third-party service providers.</div>


        <div className="mt-5 font-semibold">10. Intellectual Property</div>
        All content, branding, and platform elements are the intellectual property of ANDSPARE TECHNICAL SOLUTIONS LTD. You may not copy, modify, distribute, or reproduce any part of the Platform without our written consent.

        <div className="mt-5 font-semibold">11. Privacy Policy</div>
        Your use of the Platform is also governed by our Privacy Policy, which explains how we collect, use, and protect your data.

        <div className="mt-5 font-semibold">12. Termination</div>
        We reserve the right to suspend or terminate your account or access to the Platform at our sole discretion, without prior notice, if you violate these Terms or misuse our services.

        <div className="mt-5 font-semibold">13. Modifications</div>
        We may update or modify these Terms at any time. We will notify users via the app or email. Continued use of the Platform after changes are made constitutes your acceptance of the updated Terms.


        <div className="mt-5 font-semibold">14. Governing Law</div>
        These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes shall be subject to the jurisdiction of Nigerian courts.

        <div className="mt-5 font-semibold">15. Contact Information</div>


        <div className="mb-7 space-y-3 mt-3">
          For questions or concerns regarding these Terms, please contact us at:
          <div className="font-semibold">ANDSPARE TECHNICAL SOLUTIONS LTD</div>
          <div>Email: <span className="font-semibold">info@andspare.com</span></div>
          <div>Phone: <span className="font-semibold">02013306315</span></div>
          <div>Address: <span className="font-semibold">27 Raji Rasaki Road, Amuwo odofin, Lagos</span></div>
        </div>




        <div className="w-full mt-14 border-b pb-3 mb-3">
          <div className="flex flex-col md:flex-row w-11/12 mx-auto gap-5 items-center justify-between">
            <div className="flex flex-col gap-1">
              <h1 className='text-[1.5rem] font-bold'>Start your NSpare journey today</h1>
              <p className='text-[1rem] text-[#82828a]'>Join over 4,000+ startups already growing with Untitled.</p>
            </div>
            <Link to="/signup" className='mainbg px-4 py-2 rounded-md text-white'>Get started</Link>

          </div>
        </div>
      </div>
    </>
  )
}
