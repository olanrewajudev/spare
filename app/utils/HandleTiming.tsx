import React, { useState } from 'react'

type componentProps = {
  tag: string 
  forms: {
    open_time: string 
    close_time: string
  } 
  setForms: any 
  isError: string
}

export default function HandleTiming({ tag, forms, setForms, isError }: componentProps) {
    
  const [value, setValue] = useState((tag === 'open_time') ? forms.open_time : forms.close_time)

  const handleInputChange = (event: any) => {
    let inputValue = event.target.value.replace(/:/g, ''); // Remove any existing colons
    if (inputValue.length > 2) {
      inputValue = inputValue.slice(0, 2) + ':' + inputValue.slice(2);
    }
    setValue(inputValue)
  };

  const handlekeyup = (event: any) => {
    let inputValue = event.target.value.replace(/:/g, ''); // Remove any existing colons
    if (inputValue.length > 2) {
      inputValue = inputValue.slice(0, 2) + ':' + inputValue.slice(2);
    }
    if(tag === 'open_time') {
        return setForms({...forms, open_time: inputValue})
    }else {
        return setForms({...forms, close_time: inputValue})
    }
  }
  
  return (
    <div className='relative'>
      <div className='flex items-center'>
        <div className="bg-[#ede8ed] p-3.5 text-sm rounded-tl-lg rounded-bl-lg">{tag === 'open_time' ? 'AM' : 'PM'}</div>
        <input
          type="text"
          className='_input'
          value={value}
          onKeyUp={handlekeyup}
          onChange={handleInputChange}
          maxLength={5}
          placeholder="00:00"
        />
      </div>
      {isError && <div className="text-sm absolute -bottom-5 left-0 text-red-700">{isError}</div>}
    </div>
  )
}