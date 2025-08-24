import React from 'react'
import { Link } from 'react-router'

export default function Cookies() {
  return (
    <>
      <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
        <div className="text-center text-primary">Effective Date: 29 April 2025</div>
        <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
          <div className="text-center text-[2rem] font-bold">Cookie Policy for NSpare</div>
          <div className="text-center text-[1rem] text-[#82828a]">This Cookie Policy explains how NSpare, a service owned by ANDSPARE TECHNICAL SOLUTIONS LTD, uses cookies and similar technologies to recognize you when you visit our website or use our mobile applications. It explains what these technologies are, why we use them, and your rights to control our use of them.</div>
        </div>



        <div className="font-semibold mt-5">1. What Are Cookies?</div>
        Cookies are small data files that are placed on your computer or mobile device when you visit a website or use an app. Cookies are widely used by website and application owners to make their platforms work efficiently, as well as to provide reporting information.
        <div className="mt-3">Cookies set by the website or app owner (in this case, NSpare) are called “first-party cookies.” Cookies set by parties other than the website/app owner are called “third-party cookies.” Third-party cookies enable third-party features or functionality to be provided on or through the platform (such as analytics and advertising).</div>

        <div className="font-semibold mt-5">2. Why We Use Cookies</div>
        We use cookies for several reasons. Some cookies are required for technical reasons to operate our website and mobile applications, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our platform. Third parties serve cookies through our website for analytics and other purposes.
        Specifically, we use cookies to:
        <div className='mt-3'>Ensure the platform functions properly</div>

        <div className='mt-3'>Remember your preferences and login details</div>

        <div className='mt-3'>Understand how our platform is used so we can improve it</div>

        <div>Enable features like saving vehicle information or preferred service </div> className='mt-3'providers

        <div className='mt-3'>Deliver relevant advertising (when applicable)</div>


        <div className="font-semibold mt-5">3. Types of Cookies We Use</div>
        <div className='font-medium mt-3'>Essential Cookies</div>
        These cookies are necessary to provide you with services available through our platform and to use some of its features, such as access to secure areas.

        <div className='font-medium mt-3'>Performance and Analytics Cookies</div>
        These cookies collect information about how users interact with our platform, such as which pages are visited most often. This helps us improve overall functionality.

        <div className='font-medium mt-3'>Functionality Cookies</div>
        These cookies allow our platform to remember choices you make (such as your username, language, or region) and provide enhanced, personalized features.

        <div className='font-medium mt-3'>Targeting/Advertising Cookies</div>
        These cookies may be used to make advertising messages more relevant to you and your interests. They also perform functions like preventing the same ad from continuously reappearing.


        <div className="font-semibold mt-5">4. How You Can Control Cookies</div>
        You have the right to decide whether to accept or reject cookies. You can set or amend your web browser or mobile device controls to accept or refuse cookies. If you choose to reject cookies, you may still use our platform, though some functionality and areas may be restricted.
        <div className="my-5">To manage cookies, please consult the help section of your browser or device.</div>
        For more information on how to manage and delete cookies, visit <a rel="noreferrer" target="_blank" href="www.allaboutcookies.org" className="underline text-blue-600">www.allaboutcookies.org</a> .

        <div className="font-semibold mt-5">5. Changes to This Cookie Policy</div>
        We may update this Cookie Policy from time to time to reflect changes to our practices or for other operational, legal, or regulatory reasons. Please revisit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.

        <div className="font-semibold mt-5">6. Contact Us</div>
        <div className="mb-7 space-y-3 mt-3">
          If you have any questions about our use of cookies or this Cookie Policy, please contact us at:
          <div className="font-semibold">ANDSPARE TECHNICAL SOLUTIONS LTD</div>
          <div>Email: <span className="font-semibold">info@andspare.com</span></div>
          <div>Phone: <span className="font-semibold">02013306315</span></div>
          <div>Address: <span className="font-semibold">27 Raji Rasaki Road, Amuwo odofin, Lagos</span></div>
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
    </>
  )
}
