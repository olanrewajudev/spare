
import React, { useState } from 'react'
import { IoChevronDownSharp } from "react-icons/io5";
import { IoChevronUpSharp } from "react-icons/io5";

const SpareInput = ({value}: {value: string}) => {
  const [form, setForm] = useState(value)

  return (
    <div className='w-full border h-10 flex items-center justify-between px-2 rounded-md'>
       <input type="text" className='text-sm text-zinc-400'  value={form} onChange={e => setForm(e.target.value)} />
       <IoChevronDownSharp/>
    </div>
  )
}

export default SpareInput