

type componentProps = {
  title: string 
  type?: "submit" | "button"
  onClick?: () => void 
  className?: string 
  loading?: boolean
}

import React from 'react'
export default function Formbutton({ title, type = "submit", onClick, className, loading }: componentProps) {
  return (
    <div className='mt-6'>
      <button
      disabled={loading ? true : false}
        onClick={onClick}
        type={type} className={`${loading ? 'bg-primary/60 cursor-not-allowed' : 'bg-primary hover:bg-purple'} text-white py-4 px-5 w-full rounded-lg ${className} cursor-pointer transition-all -active:scale-90`}>
        <div className="flex items-center justify-center gap-3">
          {title}
          {loading && <div className="lds-ellipsis"><div></div><div></div><div></div><div></div></div>}
        </div>
      </button>
    </div>
  )
}
