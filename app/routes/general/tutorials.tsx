
import EmbedVideo from '~/components/admin/EmbedVideo'
import { Apis, clientFetchUrl } from '~/services/Apis'
import { SideTags, TopTags } from '~/utils/functions'
import React, { Suspense, useEffect, useState } from 'react'
import { toast } from 'sonner'

type dataProps = {
    count?: number
    results?: {
        user_type: string 
        language: string 
        video_url: string
    }[]
}


function TutorialsPage() {
    const [data, setData] = useState<dataProps>({})
    const [isLoading, setIsLoading] = useState(true)
    const [language, setLanguage] = useState(TopTags[0].tag)
    const [query, setQuery] = useState(SideTags[0].tag)

    useEffect(() => {
        (async () => {
            setIsLoading(true)
            try {
                const response = await clientFetchUrl(Apis.webs.all)
                return setData(response)
            } catch (error) {
                toast.error(`${(error as Error).message}`)
            } finally {
                setIsLoading(false)
            }
        })()
    }, [])

    function handleQueryChange(tag: string, title: string) {
        if (title === 'q') {
            setQuery(tag)
        } else {
            setLanguage(tag)
        }
    }


    return (
        <div>
            <div className="bg-primary-light">
                <div className='w-11/12 lg:w-10/12 mx-auto py-16 lg:py-20'>
                    <div className="text-center text-primary">Welcome to Nspare Learning Center</div>
                    <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                        <div className="text-center text-[2rem] font-bold">NSpare Learning Center</div>
                        <div className="text-center text-[1.2rem] font-semibold">We’re here to help!</div>
                        <div className="text-center text-[1rem] text-[#82828a]">We  know you're new to NSpare and need a walk around. No worries...our tutorials have you covered from customers, to mechanics, autopart partners and even towing van operators can learn how to use NSpare here so get started now to ensure a smooth experience on the NSpare app.</div>
                    </div>
                </div>
            </div>
            <div className='w-11/12 lg:w-10/12 mx-auto  py-16 lg:py-20'>
                <div className="text-center text-primary">Get Started</div>
                <div className="w-3/4 mx-auto px-3 gap-5 flex flex-col">
                    <div className="text-center text-[2rem] font-bold">Learn to use the Nspare app</div>
                    <div className="text-center text-[1rem] text-[#82828a]">Our tutorials are made to you through any issue you may have.</div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-7 w-11/12 mx-auto mt-10 gap-5 text-sm">
                <div className="md:col-span-2">
                    <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                        {SideTags.map((item, index) => {
                            return (
                                <div key={index} onClick={() => handleQueryChange(item.tag, 'q')} className={`capitalize ${item.tag === query ? 'bg-primary text-white' : 'bg-primary-light text-primary'} text-center py-6 px-2 rounded-md font-bold cursor-pointer hover:scale-105 transition-all`}>{item.title}</div>
                            )
                        })}
                    </div>
                </div>
                <div className="md:col-span-5">
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                        {TopTags.map((item, index) => {
                            return (
                                <div key={index} onClick={() => handleQueryChange(item.tag, 'lan')} className={`capitalize ${item.tag === language ? 'bg-primary text-white' : 'bg-primary-light text-primary'} text-center py-4 px-2 rounded-md font-bold cursor-pointer hover:scale-105 transition-all`}>{item.title}</div>
                            )
                        })}
                    </div>
                    {isLoading && <div className="bg-primary-light h-[20rem] rounded-lg mt-5">
                        <div className="flex items-center justify-center size-full capitalize">Youtube playlist</div>
                    </div>}
                    {((!isLoading && (data.count && data.count > 0)) && (data.results?.find(ele => (ele.user_type === query) && (ele.language === language)))) && <div className="bg-primary-light rounded-lg mt-5">
                        <div className="w-[98%] mx-auto py-7">
                            {data.results?.map((item, index) => {
                                if ((language === item.language) && (query === item.user_type)) return (
                                    <EmbedVideo key={index} url={item.video_url} height="h-[87dvh]" />
                                ) 
                            })}</div>
                    </div>}
                    {(!isLoading && !(data.results?.find(ele => (ele.user_type === query) && (ele.language === language)))) && <div className="bg-primary-light rounded-lg mt-5">
                        <div className="w-11/12 mx-auto py-7">
                            <div className="">No Playlist</div>
                        </div>
                    </div>}
                </div>
            </div>
        </div>
    )
}



export default TutorialsPage
