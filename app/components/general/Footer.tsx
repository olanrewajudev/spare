
import { FooterLinks, NoFooter } from '~/utils/pageUtils'
import Imaged from '~/utils/Imaged'
import { Link, useLocation } from 'react-router'

type footerlinksProps = {
    title: string 
    links: {
        isNew: boolean 
        href: string 
        title: string
    }[]
}
export default function Footer() {
   
    const {pathname} = useLocation()
    
    if(!NoFooter.includes(pathname)) return (
        <>
            <div className='w-11/12 lg:w-10/12 mx-auto py-[4rem]'>
                <div className="">
                    <div className="grid grid-cols-3 gap-5 lg:grid-cols-6">
                        {FooterLinks.map((item: footerlinksProps, index: number) => (
                            <div className="" key={index}>
                                <div className="text-sm text-zinc-400 capitalize">{item.title}</div>
                                <div className="flex flex-col">
                                    {item.links.map((ele, i) => (
                                       !ele.isNew ? <Link to={`${ele.href}`} key={i} className='py-2.5 text-sm capitalize text-zinc-800'>{ele.title}</Link> :
                                       <a href={`${ele.href}`} rel="noreferrer" target="_blank" key={i} className='py-2.5 text-sm capitalize text-zinc-800'>{ele.title}</a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-5 border-t border-slate-300 mt-10 pt-10">
                    <div className="">
                        <Imaged src="/images/logo.svg" className="size-full" />
                    </div>
                    <div className="text-sm text-slate-500 text-right">© {new Date().getFullYear()} NSpare. All rights reserved.</div>
                </div>
            </div>
        </>
    )
}
