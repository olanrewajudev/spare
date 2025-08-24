import React from 'react'
import { Link } from 'react-router'

export default function PrivacyPolicy() {
  return (
    <div>
      <div className='w-11/12 lg:w-10/12 mx-auto  mt-16'>
        <div className="text-center text-primary">Effective Date: 29th April 2025</div>
        <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col mb-10">
          <div className="text-center text-[2rem] font-bold">Privacy Policy</div>
          <div className="text-center text-[1rem] text-[#82828a]"> Welcome to NSpare, a digital platform owned and operated by ANDSPARE TECHNICAL SOLUTIONS LTD ("we," "us," or "our"). This Privacy Policy explains how we collect, use, disclose, and protect your information when you access and use our mobile applications (Android and iOS), website, and related services (collectively, the “Platform”).
            By using NSpare, you agree to the collection and use of your information in accordance with this Privacy Policy. If you do not agree with our practices, please do not use our Platform.</div>
        </div>
        <div className="font-semibold">1. Information We Collect</div>
        <div className="mt-2 mb-7">
          We collect the following types of information when you use our Platform:
          <div className="font-medium mt-5">a. Personal Information</div>
          <div> - Name</div>

          <div> - Phone number</div>

          <div> - Email address</div>

          <div> - Home or vehicle location (for pickup and towing services)</div>

          <div> - Payment details (when applicable)</div>

          <div className="font-medium mt-5">b. Vehicle Information</div>
          <div> - Make, model, and year</div>

          <div> - Plate number or VIN (when necessary)</div>

          <div> - Service or repair history</div>

          <div> - Mechanic diagnosis/autopsy reports</div>


          <div className="font-medium mt-5">c. Usage Data</div>
          <div> -  IP address</div>

          <div> - Device type and OS</div>

          <div> - Browser type and version</div>

          <div> - App usage patterns and interactions</div>

          <div className="font-medium mt-5">d. Location Data</div>
          <div> - Real-time GPS location (for towing, on-site mechanic, or pickup services)</div>
        </div>
        <div className="font-semibold">2. How We Use Your Information</div>
        <div className="mt-2 mb-7">
          We use the collected information to:
          <div> - Connect users with qualified mechanics and towing professionals</div>

          <div> - Provide accurate vehicle diagnostics and service recommendations</div>

          <div> - Facilitate the purchase and delivery of auto parts</div>

          <div> - Improve our services and user experience</div>

          <div> - Send service updates, receipts, and promotional materials</div>

          <div> - Comply with legal requirements and prevent fraud</div>
        </div>
        <div className="font-semibold">3. How We Share Your Information</div>
        <div className="mt-2 mb-7">
          We may share your information with:
          <div> - Mechanics and service providers: For booking, diagnosis, and service fulfillment</div>

          <div> -  Spare part vendors: To process and deliver your parts orders</div>

          <div> - Third-party payment processors: To securely process transactions</div>

          <div> - Law enforcement or regulatory bodies: When required by law</div>

          <div> - Affiliates and service partners: For marketing and service enhancement (with your consent)</div>

          We will never sell or rent your personal data to third parties.
        </div>
        <div className="font-semibold">4. Data Security</div>
        <div className="mt-2 mb-7">
          We implement appropriate administrative, technical, and physical safeguards to protect your data. However, no method of transmission over the Internet or method of electronic storage is 100% secure. We encourage you to use strong passwords and be cautious with your information.
        </div>
        <div className="font-semibold">5. Your Rights and Choices</div>
        <div className="mt-2 mb-7">
          You have the right to:
          <div> - Access and update your personal information</div>

          <div> - Request deletion of your data (subject to legal or operational requirements)</div>

          <div> - Opt out of marketing communications</div>

          <div> - Limit or restrict location tracking through device settings</div>

          To exercise any of these rights, please contact us at: <a href="mailto:privacy@NSpare.com.ng" className="underline">privacy@NSpare.com.ng</a> .
        </div>
        <div className="font-semibold">6. Children's Privacy</div>
        <div className="mt-2 mb-7">
          NSpare is not intended for use by individuals under the age of 18. We do not knowingly collect information from minors.
        </div>
        <div className="font-semibold">7. Cookies and Tracking Technologies</div>
        <div className="mt-2 mb-7">
          Our website may use cookies and similar technologies to improve functionality, analyze traffic, and enhance user experience. You can control cookie preferences through your browser settings.
        </div>
        <div className="font-semibold">8. Changes to This Privacy Policy</div>
        <div className="mt-2 mb-7">
          We may update this Privacy Policy from time to time. We will notify users of significant changes through email or Platform notifications. Continued use of the Platform after changes take effect constitutes acceptance of the updated policy.
        </div>
        <div className="font-semibold">9. Contact Us</div>
        <div className="mb-7 space-y-3 mt-3">
          If you have questions, concerns, or complaints about this Privacy Policy or our data practices, please contact:
          <div className="font-semibold">ANDSPARE TECHNICAL SOLUTIONS LTD</div>
          <div>Email: <span className="font-semibold">info@andspare.com</span></div>
          <div>Phone: <span className="font-semibold">02013306315</span></div>
          <div>Address: <span className="font-semibold">27 Raji Rasaki Road, Amuwo odofin, Lagos</span></div>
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
