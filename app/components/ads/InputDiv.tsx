import Imaged from '~/utils/Imaged'


const InputDiv = ({placeholder,border=true}: {placeholder: string, border?: boolean}) => {
  return (
    <div className={`${border ? 'border px-3':''} flex items-center justify-between h-10 border-zinc-300 outline-none text-sm w-full rounded-lg  `}>
     <input type="text" className=' h-full w-3/4 outline-none ' placeholder={placeholder} />
     <Imaged className='cursor-pointer' src={'/mechuser/chevron-down.svg'} width={20} height={20} alt='NSpare' />
    </div>
  )
}

export default InputDiv