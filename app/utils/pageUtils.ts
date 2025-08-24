
export const TowingNavbarLinks = [
    {title: 'dashboard', url: '/auth_towing'},
    {title: 'analytics', url: '/auth_towing/analytics'},
    {title: 'orders', url: '/auth_towing/orders'},
    {title: 'wallet', url: '/auth_towing/wallet'},
    {title: 'reviews', url: '/auth_towing/reviews'},
    {title: 'settings', url: '/auth_towing/settings'},
]


export const AccountNavbarLinks = [
    {title: "user account", tag: "VEHICLE_OWNER", url: '/user'},
    {title: "mechanic", tag: "MECHANIC", url: '/mechuser'},
    {title: "vendor", tag: "VENDOR", url: '/auth_vendor'},
    {title: "towing", tag: "TOWING_SERVICE", url: '/auth_towing'},
    {title: "logistics", tag: "LOGISTICS", url: '/logistics'},
]

export const TowsActiveBars = [
    {title: "Ads", url: '/auth_towing/ads?tag=Ads_campaign'},
]

export const VendActiveBars = [
    {title: "Ads", url: '/auth_vendor/ads?tag=Ads_campaign'},
]

export const MechActiveBars = [
    {title: "Ads", url: '/mechuser/ads?tag=Ads_campaign'},
]

export const UserNavbarLinks = [
    {title: 'dashboard', url: '/user'},
    {title: 'orders', url: '/user/orders'},
    {title: 'services', url: '/user/services'},
    {title: 'analytics', url: ''},
    {title: 'messages', url: '/user/messages'},
    {title: 'wallet', url: '/user/wallet'},
    {title: 'settings', url: '/user/settings'},
]

export const VendorNavbarLinks = [
    {title: 'overview', url: '/auth_vendor'},
    {title: 'inventory', url: '/auth_vendor/inventory'},
    {title: 'orders', url: '/auth_vendor/orders'},
    {title: 'reviews', url: '/auth_vendor/reviews'},
    {title: 'messages', url: '/auth_vendor/messages'},
    {title: 'settings', url: '/auth_vendor/settings'},
]

export const LogisticsNavbarLinks = [
    {title: 'overview', url: '/logistics'},
    {title: 'schedule', url: '/logistics/schedule'},
    {title: 'requests', url: '/logistics/requests'},
    {title: 'reviews', url: '/logistics/reviews'},
    {title: 'messages', url: '/logistics/messages'},
    {title: 'settings', url: '/logistics/settings'},
]

export const HomeHeader = [
    {
        title: 'Home',
        link: `/`
    },
    {
        title: 'Services',
        link: `/services`
    },
    {
        title: 'Mechanics',
        link: `/mechanics`
    },
    {
        title: 'Spare parts',
        link: `/spare-parts`
    },
    {
        title: 'About us',
        link: `/about-us`
    },
    {
        title: 'Contact us',
        link: `/contact-us`
    },
]

export const SubscriptionLevels = [
    "BASIC",
    "PREMIUM",
    "PRO",
]

export const ServiceCategories = [
    "CAMPAIGN",
    "priority_list,"
]

export const OrderTimeLines = [
    "Processing",
    "Awaiting Delivery",
    "In Transit",
    "Delivered",
    "Cancelled",
    "Completed",
]
export const OrderRequestTimeLines = [
    {
        custom: OrderTimeLines[0],
        title: OrderTimeLines[0],
        content: OrderTimeLines[0],
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: OrderTimeLines[1],
        title: OrderTimeLines[1],
        content: OrderTimeLines[1],
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: OrderTimeLines[2],
        title: OrderTimeLines[2],
        content: OrderTimeLines[2],
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: OrderTimeLines[3],
        title: OrderTimeLines[3],
        content: OrderTimeLines[3],
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: OrderTimeLines[4],
        title: OrderTimeLines[4],
        content: OrderTimeLines[4],
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: OrderTimeLines[5],
        title: OrderTimeLines[5],
        content: OrderTimeLines[5],
        img: '/user/ic10.svg',
        stat: true,
    },
]
export const ServiceRequestTimeLines = [
    {
        custom: 'Requesting',
        title: ['requesting', 'pending'],
        content: 'Order confirmed with service id number', // 1
        img: '/user/ic10.svg',
        stat: false,
    },
    // {
    //     custom: 'Accepted',
    //     title: 'Accepted',
    //     content: 'Mechanic accepted the request',
    //     img: '/user/ic10.svg',
    //     stat: false,
    // },
    // {
    //     custom: 'Pending',
    //     title: 'Pending',
    //     content: 'Customer paid for inspection fee',
    //     img: '/user/ic10.svg',
    //     stat: true,
    // },
    {
        custom: 'In Transit',
        title: ['inspection enroute', 'accepted'],
        content: 'Vehicle inspected by mechanic', // 2
        img: '/user/ic10.svg',
        stat: true,
    },
    {
        custom: 'Issue Confirmed',
        title: ['inspected', 'active', 'issue resolved'],
        content: 'Vehicle issue confirmed by mechanic', // 3
        img: '/user/ic10.svg',
        stat: true,
    },
    // {
    //     custom: 'Active',
    //     title: 'Active',
    //     content: 'Customer pays service charge after inspection',
    //     img: '/user/ic10.svg',
    //     stat: false,
    // },
    // {
    //     custom: 'Issue Resolved',
    //     title: 'Resolve Enroute',
    //     content: 'Mechanic set out to resolve the issue',
    //     img: '/user/ic10.svg',
    //     stat: true,
    // },
    {
        custom: 'Completed',
        title: ['completed'],
        content: 'Vehicle issue resolved by mechanic', // 4
        img: '/user/ic10.svg',
        stat: true,
    },
    // {
    //     title: 'Returned',
    //     content: '',
    //     img: '/user/ic10.svg'
    // },
    // {
    //     title: 'Rejected',
    //     content: '',
    //     img: '/user/ic10.svg'
    // },
]
// export const ServiceRequestTimeLines = [
//     {
//         custom: 'Requesting',
//         title: 'Requesting',
//         content: 'Customer requested for a mechanic service',
//         img: '/user/ic10.svg',
//         stat: false,
//     },
//     {
//         custom: 'Accepted',
//         title: 'Accepted',
//         content: 'Mechanic accepted the request',
//         img: '/user/ic10.svg',
//         stat: false,
//     },
//     {
//         custom: 'Pending',
//         title: 'Pending',
//         content: 'Customer paid for inspection fee',
//         img: '/user/ic10.svg',
//         stat: true,
//     },
//     {
//         custom: 'In Transit',
//         title: 'Inspection Enroute',
//         content: 'Mechanic set out for inspection',
//         img: '/user/ic10.svg',
//         stat: true,
//     },
//     {
//         custom: 'Issue Confirmed',
//         title: 'Inspected',
//         content: 'Mechanic complete inspection',
//         img: '/user/ic10.svg',
//         stat: true,
//     },
//     {
//         custom: 'Active',
//         title: 'Active',
//         content: 'Customer pays service charge after inspection',
//         img: '/user/ic10.svg',
//         stat: false,
//     },
//     {
//         custom: 'Issue Resolved',
//         title: 'Resolve Enroute',
//         content: 'Mechanic set out to resolve the issue',
//         img: '/user/ic10.svg',
//         stat: true,
//     },
//     {
//         custom: 'Completed',
//         title: 'Completed',
//         content: 'Vehicle issue',
//         img: '/user/ic10.svg',
//         stat: true,
//     },
//     // {
//     //     title: 'Returned',
//     //     content: '',
//     //     img: '/user/ic10.svg'
//     // },
//     // {
//     //     title: 'Rejected',
//     //     content: '',
//     //     img: '/user/ic10.svg'
//     // },
// ]


export const SignupOptions = [
    {img: "/images/av25.svg", content: "VEHICLE_OWNER", slug: 'car_owner'},
    {img: "/images/av26.svg", content: "MECHANIC", slug: 'mechanic'},
    {img: "/images/av27.svg", content: "VENDOR", slug: 'spare_parts_dealer'},
    {img: "/images/av28.svg", content: "TOWING_SERVICE", slug: 'towing_service'},
    // {img: "/images/logs.svg", content: "LOGISTICS", slug: 'logistics'},
]

export const HeaderTags = [
    "Spark plugs replacement",
    "Change oil and filter",
    "Brake pads replacement",
    "Battery replacement",
    'Change tires',
    "See more"
]

export const HeaderTags2 = [
    "Brakes",
    "Battery",
    "Alternator",
    "Engine",
    "Radiator",
    "Spark Plug",
    "Clutch",
    "Camshaft",
    "Muffler",
    "Axle",
    "See More",
]

export const MissionTags = [
    {
        img: '/images/ic9.svg',
        title: 'TraNSparent pricing',
        content: 'Know the cost upfront before committing to repairs, maintenance or towing service.'
    },
    {
        img: '/images/ic10.svg',
        title: 'Verified mechanics',
        content: 'Connect with certified mechanics in your area for trustworthy services.'
    },
    {
        img: '/images/ic11.svg',
        title: 'Genuine spare parts',
        content: 'Access authentic spare parts from reliable vendors for peace of mind.'
    },
    {
        img: '/images/ic12.svg',
        title: 'Convenient booking',
        content: 'Schedule appointments easily and track service progress in real-time.'
    },
]

export const NSpareWorksTags = [
    {title: `Connect:`, content: `Input your location and vehicle details to find verified mechanics, spare parts vendors and tow trucks nearby.`},
    {title: `Book:`, content: ` Schedule appointments easily and track service progress in real-time.`},
    {title: `Repair:`, content: ` Receive traNSparent pricing and access genuine spare parts for reliable repairs.`},
    {title: `Review:`, content: ` Share your feedback to help others make informed decisions.`},
]

export const FaqQuestions = [
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `How does NSpare verify spare part dealers and mechanics?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `Can I trust the quality of spare parts sourced through NSpare?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `How can I schedule repairs with a mechanic through NSpare?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `What payment options are available on NSpare?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `How does NSpare handle customer disputes or issues with purchases?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
    {
        img1: '/images/ic7.svg',
        img2: '/images/ic8.svg',
        title: `Are there any additional fees or charges when using NSpare's platform?`,
        content: `NSpare employs a rigorous verification process to ensure the authenticity and professionalism of our partners. Dealers and mechanics undergo thorough background checks, including verification of licenses, certifications, and customer reviews, before being listed on our platform.`
    },
]

export const Mechs = [
    {
        img: `/images/av7.svg`,
        name: `Autotech Solutions`,
        status: `online`,
        stars: 4.5,
        location: "Garki, Abuja",
        deal: "Car Repairs | Maintenance",
        id:1
    },
    {
        img: `/images/av8.svg`,
        name: `FixMaster Pro`,
        status: `online`,
        stars: 4.7,
        location: "Ikoyi, Lagos",
        deal: "Car Repairs | Diagnostics",
        id:2
    },
    {
        img: `/images/av9.svg`,
        name: `DetailCraft Elite`,
        status: `online`,
        stars: 4.6,
        location: "Port Harcourt, Rivers",
        deal: "Maintenance | Detailing",
        id:3
    },
    {
        img: `/images/av10.svg`,
        name: `MotorTech Experts`,
        status: `online`,
        stars: 4.5,
        location: "Kano, Kano",
        deal: "Car Repairs | Maintenance, Diagnostics",
        id:4
    },
    {
        img: `/images/av7.svg`,
        name: `Autotech Solutions`,
        status: `online`,
        stars: 4.5,
        location: "Garki, Abuja",
        deal: "Car Repairs | Maintenance",
        id:5
    },
    {
        img: `/images/av8.svg`,
        name: `FixMaster Pro`,
        status: `online`,
        stars: 4.7,
        location: "Ikoyi, Lagos",
        deal: "Car Repairs | Diagnostics",
        id:6
    },
    {
        img: `/images/av9.svg`,
        name: `DetailCraft Elite`,
        status: `online`,
        stars: 4.6,
        location: "Port Harcourt, Rivers",
        deal: "Maintenance | Detailing",
        id:7
    },
    {
        img: `/images/av10.svg`,
        name: `MotorTech Experts`,
        status: `online`,
        stars: 4.5,
        location: "Kano, Kano",
        deal: "Car Repairs | Maintenance, Diagnostics",
        id:8
    },
    {
        img: `/images/av11.svg`,
        name: `SwiftCare Automotive`,
        status: `offline`,
        stars: 4.4,
        location: "Kaduna, Kaduna",
        deal: "Maintenance | Detailing",
        id:9
    },
    {
        img: `/images/av12.svg`,
        name: `ReviveTech Services`,
        status: `online`,
        stars: 4.3,
        location: "Orogun, Ibadan",
        deal: "Car Repairs | Diagnostics",
        id:10
    },
    {
        img: `/images/av13.svg`,
        name: `Precision Mechanics`,
        status: `online`,
        stars: 4.2,
        location: "Plateau, Jos",
        deal: "Car Repairs | Maintenance | Diagnostics",
        id:11
    },
    {
        img: `/images/av14.svg`,
        name: `DriveWise Solutions`,
        status: `offline`,
        stars: 4.1,
        location: "Enugu, Enugu",
        deal: "Maintenance | Detailing",
        id:12
    },
]

export const HomeSpareParts = [
    {
        img: `/images/av15.svg`,
        name: `Brakes`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av16.svg`,
        name: `Axle`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av17.svg`,
        name: `Battery`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av18.svg`,
        name: `Radiator`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av19.svg`,
        name: `Engine`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av20.svg`,
        name: `Headlights`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av21.svg`,
        name: `Bumpers`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av22.svg`,
        name: `Piston`,
        stars: 4.5,
        pricing: `15,000`
    },
]

export const Testimonials = [
    {
        img: `/images/av2.svg`,
        name: `Aisha Abubakar`,
        status: `Vehicle Owner`,
        stars: 4,
        content: `"With NSpare, it's been incredibly easy. I've sourced parts for my car and scheduled repairs with trusted mechanics, all from the comfort of my home. Thank you, NSpare, for making automotive maintenance a breeze!"`
    },
    {
        img: `/images/av1.svg`,
        name: `Emeka Okafor`,
        status: `Mechanic`,
        stars: 4,
        content: `"As a mechanic, I rely on quality spare parts and a steady flow of customers. I've connected with new clients and expanded my services, all thanks to the platform's comprehensive network of verified dealers and seamless booking system. "`
    },
    {
        img: `/images/av3.svg`,
        name: `Fatima Ibrahim`,
        status: `Spare Parts Dealer`,
        stars: 4,
        content: `"As a spare parts dealer, trust is everything. The team behind NSpare has created a platform that benefits both suppliers and customers. Thank you, NSpare, for making it easier to do business in the automotive industry."`
    },
    {
        img: `/images/av2.svg`,
        name: `Aisha Abubakar`,
        status: `Vehicle Owner`,
        stars: 4,
        content: `"With NSpare, it's been incredibly easy. I've sourced parts for my car and scheduled repairs with trusted mechanics, all from the comfort of my home. Thank you, NSpare, for making automotive maintenance a breeze!"`
    },
    {
        img: `/images/av1.svg`,
        name: `Emeka Okafor`,
        status: `Mechanic`,
        stars: 4,
        content: `"As a mechanic, I rely on quality spare parts and a steady flow of customers. I've connected with new clients and expanded my services, all thanks to the platform's comprehensive network of verified dealers and seamless booking system. "`
    },
    {
        img: `/images/av3.svg`,
        name: `Fatima Ibrahim`,
        status: `Spare Parts Dealer`,
        stars: 4,
        content: `"As a spare parts dealer, trust is everything. The team behind NSpare has created a platform that benefits both suppliers and customers. Thank you, NSpare, for making it easier to do business in the automotive industry."`
    },
]

export const FooterContacts = [
    {
        img: `/images/ic1.svg`,
        title: `email`,
        content1: `Our friendly team is here to help.`,
        content2: `info@andspare.com`,
        link: false,
    },
    {
        img: `/images/ic2.svg`,
        title: `live chat`,
        content1: `Give us a chat, we’re online!`,
        content2: `NSpare nearby buddy`,
        link: false,
    },
    {
        img: `/images/ic3.svg`,
        title: `phone`,
        content1: `Mon-Fri from 8am to 5pm.`,
        content2: `02013306315`,
        link: false,
    },
    {
        img: `/images/ic4.svg`,
        title: `facebook`,
        content1: `Our friendly team is on Facebook!`,
        content2: `NSpare support`,
        link: "https://www.facebook.com/profile.php?id=61567371773736"
    },
    {
        img: `/images/ic5.svg`,
        title: `linkedin`,
        content1: `Connect with us on linkedin`,
        content2: `@NSpare`,
        link: "http://linkedin.com/company/NSpare"
    },
    // {
    //     img: `/images/ic5.svg`,
    //     title: `x`,
    //     content1: `See live tweets from X`,
    //     content2: `@NSpare_support`,
    //     link: "http://linkedin.com/company/NSpare"
    // },
    {
        img: `/images/ic6.svg`,
        title: `instagram`,
        content1: `Connect with us on Instagram`,
        content2: `@NSpare_support`,
        link: "https://www.instagram.com/NSpareapp/"
    },
]

export const FooterLinks = [
    {
        title: "product",
        links: [
            {title: "overview", href: "/about-us", isNew: false},
            {title: "features", href: "/features", isNew: false},
        ]
    },
    {
        title: "company",
        links: [
            {title: "about us", href: "/about-us", isNew: false},
            {title: "careers", href: "/careers", isNew: false},
            {title: "support", href: "/support", isNew: false},
            {title: "contact", href: "/contact-us", isNew: false},
        ]
    },
    {
        title: "resources",
        links: [
            {title: "newsletters", href: "", isNew: false},
            {title: "tutorials", href: "/tutorials", isNew: false},
        ]
    },
    {
        title: "use cases",
        links: [
            {title: "startups", href: "/startup", isNew: false},
            {title: "enterprise", href: "/enterprise", isNew: false},
            {title: "government", href: "/government", isNew: false},
        ]
    },
    {
        title: "social",
        links: [
            {title: "linkedin", href: "http://linkedin.com/company/NSpare", isNew: true},
            {title: "facebook", href: "https://www.facebook.com/profile.php?id=61567371773736", isNew: true},
            {title: "instagram", href: "https://www.instagram.com/NSpareapp", isNew: true},
            {title: "youtube", href: "https://www.youtube.com/channel/UC8scA5QDCeSV_IZnvp9XRJg", isNew: true},
        ]
    },
    {
        title: "legal",
        links: [
            {title: "terms", href: "/terms-and-conditions", isNew: false},
            {title: "privacy", href: "/privacy-policy", isNew: false},
            {title: "cookies", href: "/cookies", isNew: false},
        ]
    },
]

export const BlogData = [
    {
        img: `/blogs/img1.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img2.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img3.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img4.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img5.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img6.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img7.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img8.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
    {
        img: `/blogs/img9.svg`,
        tag: 'Maintenance Tips',
        title: `The Importance of Regular Car Maintenance`,
        content: `Explore why regular maintenance is crucial for keeping your vehicle running smoothly and preventing...`,
        author: `/images/av1.svg`,
        name: `Olivia Rhye`,
        posted: `19 Jan 2022`,
    },
]

export const FeatureOptions = [
    {
        img: `/features/ic1.svg`,
        title: `On-Demand Mechanic Services`,
        content: `Need a mechanic urgently or just for routine maintenance? NSpare lets you request a certified mechanic anytime, anywhere. Whether it’s at home, work, or roadside, we’ll send a professional to your location to inspect and fix your vehicle efficiently.`,
    },
    {
        img: `/features/ic2.svg`,
        title: `Vehicle Autopsy & Diagnosis`,
        content: `Before any repair or part replacement, NSpare’s experts conduct a thorough “Vehicle Autopsy” to identify the real issues. This ensures you never pay for unnecessary fixes or guesswork.`,
    },
    {
        img: `/features/ic3.svg`,
        title: `Spare Parts Marketplace`,
        content: `Looking for genuine spare parts? NSpare offers a robust marketplace of high-quality auto parts tailored to your vehicle’s exact needs — no more guesswork or fake parts.`,
    },
    {
        img: `/features/ic4.svg`,
        title: `24/7 Towing Services`,
        content: `Stuck on the road? Request instant towing with NSpare. Our growing network of tow truck operators ensures quick response and safe vehicle transport, no matter the time or place.`,
    },
    {
        img: `/features/ic5.svg`,
        title: `Cross-Platform Access`,
        content: `Whether you’re at your desk or on the go, NSpare will be accessible on all major platforms`,
    },
    {
        img: `/features/ic6.svg`,
        title: `Secure Payments & Service Records`,
        content: `Pay securely through NSpare using your preferred payment method. Your transaction and service history is always available for your reference.`,
    },
]

export const ServicesPage = [
    {
        img: '/services/img4.svg',
        title: 'Verified Mechanics',
        content: `Connect with certified mechanics in your area for reliable and trustworthy repair services. Our network of mechanics undergoes a rigorous verification process to ensure high-quality service delivery.`
    },
    {
        img: '/services/img5.svg',
        title: 'Genuine Spare Parts',
        content: `Access authentic spare parts from reliable vendors to ensure the longevity and performance of your vehicle. We partner with trusted suppliers to offer a wide range of genuine parts for various makes and models.`
    },
    {
        img: '/services/img6.svg',
        title: 'Efficient Towing Service',
        content: `NSpare's efficient towing service connects you with verified towing companies swiftly and seamlessly. Each provider undergoes thorough verification for reliability, ensuring prompt response times and traNSparent pricing.`
    },
    {
        img: '/services/img7.svg',
        title: 'TraNSparent Pricing',
        content: `Say goodbye to hidden costs and surprise bills. With NSpare, you'll receive traNSparent pricing upfront, allowing you to make informed decisions about your vehicle repairs and maintenance.`
    },
    {
        img: '/services/img8.svg',
        title: 'Convenient Booking',
        content: `Schedule appointments with ease and track service progress in real-time. Our user-friendly platform makes it simple to book appointments and manage your vehicle's maintenance schedule.`
    },
    {
        img: '/services/img9.svg',
        title: 'Expert Advice & Resources',
        content: `Gain access to expert advice and resources to empower you as a car owner. From maintenance tips to troubleshooting guides, NSpare equips you with the knowledge you need to make informed decisions about your vehicle.`
    },
]

 const FooterPages = {
    services: "/services",
    blogs: "/blogs",
    login: "/login",
    signup: "/signup",
}
export const NoFooter = [
    FooterPages.login,
    FooterPages.signup,
]

export const NoFaq = [
    FooterPages.services,
]

export const cities =[
    {
        title:'lagos'
    },
    {
        title:'abuja'
    },
    {
        title:'warri'
    },
    {
        title:'owerri'
    },
    {
        title:'ibadan'
    },
]


export const Mechengr = [
    {
        name:'Autotech Solutions',
        location:'surulere',
        field:'Car Repairs || Maintenance',
        star:4.6,
        status:'online'
    },
    {
        name:'FixMaster Pro',
        location:'Igando',
        field:'Car Repairs || Diagnostics',
        star:4.7,
        status:'offline'
    },
    {
        name:'DetailCraft Elite',
        location:'Ogudu',
        field:'Maintenance || Detailing',
        star:4.8,
        status:'online'
    },
    {
        name:'MotorTech Experts',
        location:'Okota',
        field:'Car Repairs || Diagnostics',
        star:4.5,
        status:'offline'
    },
]

export const boxes = [
    {
        title:'All'
    },
    {
        title:'Car Repairs'
    },
    {
        title:'Maintenance'
    },
    {
        title:'Detailing'
    },
    {
        title:'Diagnostics'
    },
]

export const repairs = [
    {
        title:'Car Repair',
    },
    {
        title:'Car Maintenance'
    },
    {
        title:'Car Diagnosis'
    },
    {
        title:'Car Detailing'
    },
]


export const  towing =[
    {
        title:'Regular Towing',
        desc:"SwiftTow solutions offers traditional towing services utilizing standard tow trucks, ensuring safe and reliable transportation of vehicles to their designated destinations. With regular towing, vehicles are securely attached to the tow trucks rear and transported with care, providing an efficient solution for variety of roadside assistance needs, from breakdowns to accidents."
    },
    {
        title:'Flat-bed Towing',
        desc:"With Flat-bed towing, SwiftTow solutions utilizes specialized trucks eqiupped with with flat beds to securely transport vehicles, offering an extra level of protection ideal for luxury or high performance cars. Flat-bed towing involves loading the vehicle onto the flat bed of the truck."
    },
    {
        title:'Our service policy',
        desc:"At SwiftTow Solutions, our service policy on NSpare prioritizes traNSparency and customer satisfaction, ensuring a seamless experience. With our commitment to excellence, we guarantee reliable and profesional automotive care for all of our customers "
    },
]
//     
export const options = [
    {
        title:'Key Features'
    },
    {
        title:'Specifications'
    },
]
export const brakes =[
    {

    }
]

export const productDetails = [
    {
       title:'Genuine lexus brake parts',
       desc:'For front & back lexus car (ix250)'
    },
    {
       title:'2008/2010/2012/2014/2018 bothe v6 engine',
       desc:'(2GR, 3GR, 4GR)'
    },
    {
       title:'Original lexus quality break pads ',
       desc:''
    },
    {
       title:'It has break comfort ',
       desc:''
    },
    {
       title:'Brake sensitive ',
       desc:''
    },
    {
       title:'No sensitive ',
       desc:''
    },
    {
       title:'Long service life',
       desc:''
    },
    {
       title:'High temperature resistance',
       desc:''
    },
    {
       title:'High standard',
       desc:''
    },
]


export const batteries = [
    {
        img:`/spare-parts/img3.svg`,
        title:'Battery',
        price:'15,000'
    },
    {
        img:`/spare-parts/img3.svg`,
        title:'Battery',
        price:'15,000'
    },
    {
        img:`/spare-parts/img3.svg`,
        title:'Battery',
        price:'15,000'
    },
    {
        img:`/spare-parts/battery.svg`,
        title:'Battery',
        price:'15,000'
    },
    {
        img:`/spare-parts/battery.svg`,
        title:'Battery',
        price:'15,000'
    },
    {
        img:`/spare-parts/battery.svg`,
        title:'Battery',
        price:'15,000'
    },
]

export const Towings = [
    {
        name:'SwiftTow Solutions',
        status:'online',
        location:'Garki, Abuja',
        desc:'Regular towing | Flat-bed',
        stars:4.5,
        img:'/towing/tow1.png'  
    },
    {
        name:'Roadside Rescue',
        status:'online',
        location:'Ogudu, Lagos',
        desc:'Regular towing',
        stars:4.3, 
        img:'/towing/tow2.png'
    },
    {
        name:'QuikLift Towing',
        status:'online',
        location:'Portharcourt, Rivers',
        desc:'Regular towing | Flat-bed',
        stars:4.6,
        img:'/towing/tow3.png'  
    },
    {
        name:'SwiftTow Solutions',
        status:'online',
        location:'Garki, Abuja',
        desc:'Regular towing | Flat-bed',
        stars:4.5,
        img:'/towing/tow1.png'  
    },
    {
        name:'Roadside Rescue',
        status:'offline',
        location:'Ogudu, Lagos',
        desc:'Regular towing',
        stars:4.3,
        img:'/towing/tow2.png'  
    },
    {
        name:'QuikLift Towing',
        status:'online',
        location:'Portharcourt, Rivers',
        desc:'Regular towing | Flat-bed',
        stars:4.6,
        img:'/towing/tow3.png'  
    },
    {
        name:'SwiftTow Solutions',
        status:'online',
        location:'Garki, Abuja',
        desc:'Regular towing | Flat-bed',
        stars:4.5,
        img:'/towing/tow1.png'  
    },
    {
        name:'Roadside Rescue',
        status:'offline',
        location:'Ogudu, Lagos',
        desc:'Regular towing',
        stars:4.3,
        img:'/towing/tow2.png'  
    },
    {
        name:'QuikLift Towing',
        status:'online',
        location:'Portharcourt, Rivers',
        desc:'Regular towing | Flat-bed',
        stars:4.6,
        img:'/towing/tow3.png'  
    },
    {
        name:'SwiftTow Solutions',
        status:'online',
        location:'Garki, Abuja',
        desc:'Regular towing | Flat-bed',
        stars:4.5,
        img:'/towing/tow1.png'  
    },
    {
        name:'Roadside Rescue',
        status:'offline',
        location:'Ogudu, Lagos',
        desc:'Regular towing',
        stars:4.3,
        img:'/towing/tow2.png'  
    },
    {
        name:'QuikLift Towing',
        status:'offline',
        location:'Portharcourt, Rivers',
        desc:'Regular towing | Flat-bed',
        stars:4.6,
        img:'/towing/tow3.png'  
    },
    
   
]

export const spareparts = [
    {
        img: `/images/av15.svg`,
        name: `Brakes`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av16.svg`,
        name: `Axle`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av17.svg`,
        name: `Battery`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av18.svg`,
        name: `Radiator`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av19.svg`,
        name: `Engine`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av20.svg`,
        name: `Headlights`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av21.svg`,
        name: `Bumpers`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av22.svg`,
        name: `Piston`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av15.svg`,
        name: `Brakes`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av16.svg`,
        name: `Axle`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av17.svg`,
        name: `Battery`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av18.svg`,
        name: `Radiator`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av19.svg`,
        name: `Engine`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av20.svg`,
        name: `Headlights`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av21.svg`,
        name: `Bumpers`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av22.svg`,
        name: `Piston`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av21.svg`,
        name: `Bumpers`,
        stars: 4.5,
        pricing: `15,000`
    },
    {
        img: `/images/av22.svg`,
        name: `Piston`,
        stars: 4.5,
        pricing: `15,000`
    },
]