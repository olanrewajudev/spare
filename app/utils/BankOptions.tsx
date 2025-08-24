
import React, { useEffect, useRef, useState } from 'react'
import { BanksLogo } from './Banks'

type componentProps = {
    title: string 
    setup: (value: {name: string, code?: string}) => void 
    defaultValue?: string
}

const BankOptions = ({title, setup, defaultValue}: componentProps) => {
    const [text, setText] = useState('')
    const [content, setContent] = useState(defaultValue ? defaultValue :'')
    const [codes, setCodes] = useState(BanksLogo || [])
    const [all,] = useState(BanksLogo || [])
    const togref = useRef<HTMLDivElement>(null)
    const [view, setView] = useState(false)
    
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (
                togref.current &&
                e.target instanceof Node &&
                !togref.current.contains(e.target)
            ) {
                setView(false)
            }
        }
        window.addEventListener('click', handleClick, true)
        return () => {
            window.removeEventListener('click', handleClick, true)
        }
    }, [])

    const handleChange = (val: string) => {
        setText(val)
        if(val.length > 0) {
            const findText = codes.filter(ele => ele.name.toLowerCase().includes(val?.toLowerCase()))
            setCodes(findText)
        }else {
            setCodes(all)
        }
    }
    const handleSelection = (val: {name: string}) => {
        setContent(`${val.name}`)
        setup(val)
        setView(false)
    }
    
    return (
        <div className="relative">
            <div ref={togref} className={`${view ? '' : 'hidden'} absolute top-[4.5rem] z-10 left-0 w-full bg-white border shadow-2xl`}>
                <div className="w-11/12 mx-auto mt-3">
                    <input value={text} onChange={e => handleChange(e.target.value)} placeholder='Search country here!...' type="text" className="border text-sm p-2 w-full rounded-sm" />
                    <div className="h-[20rem] overflow-y-auto scrolls">
                        {codes.map((item: any, i: any) => (
                            <div onClick={() => handleSelection(item)} className="text-xs p-1.5 border-b cursor-pointer hover:bg-slate-50" key={i}>{item.name}</div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="text-sm">{title}</div>
            <input onClick={() => setView(true)} className='border border-zinc-400 w-full rounded-lg resize-none p-3' placeholder={title} value={content} readOnly />
            {/* <div onClick={() => setView(true)} className=" rounded-lg resize-none p-3 border border-zinc-400">{content}</div> */}
        </div>
    )
}

export default BankOptions

