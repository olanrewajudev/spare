
import React, { Suspense } from 'react'
import { Link, useSearchParams } from 'react-router'
import AdsCampaign from '~/components/ads/AdsCampaign'
import AdsEditForm from '~/components/ads/AdsEditForm'
import PriorityForm from '~/components/ads/PriorityForm'
import PriorityListings from '~/components/ads/PriorityListings'

type AdsPageProps = {
    tag?: string | null;
    campaign?: string | null;
    priority_listing?: string | null;
}
const AdsPageComponent = ({ tag, campaign, priority_listing }: AdsPageProps) => {
    const links = ['Ads_campaign', 'Priority_listing']


    return (
        <div className='w-full py-10'>
            <div className="w-11/12 lg:w-10/12 mx-auto ">
                <div className="font-bold text-[1.3rem]">Ad listing</div>
                <div className="mt-5 w-11/12 mx-auto">

                    <div className="flex items-center gap-4" >
                        {links.map((item, index) => (
                            <div className="" key={index}>
                                <Link to={`?tag=${item}`} className={`${(!tag || tag === item) && ' bg-gray-200 rounded-md'} px-4 py-1.5 text-sm lg:text-base`}>{item}</Link>
                            </div>
                        ))}
                    </div>

                </div>
                <div className="h-0.5 my-5 w-full bg-gray-200"></div>
                {!campaign && (tag === links[0]) && <>
                    <AdsCampaign params={tag} businessTag='vendor' />
                </>}
                {campaign && (tag === links[0]) && <>
                    <AdsEditForm params={tag} businessTag="vendor" />
                </>}
                {!priority_listing && tag === links[1] && <>
                    <PriorityListings params={tag} businessTag="vendor" />
                </>}
                {priority_listing && tag === links[1] && <>
                    <PriorityForm params={tag} businessTag="vendor" />
                </>}

            </div>
        </div>
    )
}

export default function VendorAdsPage() {
    const [searchParams] = useSearchParams()
    const searchTag = searchParams.get('tag')
    const searchCampaign = searchParams.get('campaign')
    const searchPriority = searchParams.get('priority_listing')
    return (
        <Suspense>
            <AdsPageComponent tag={searchTag} campaign={searchCampaign} priority_listing={searchPriority} />
        </Suspense>
    )
}