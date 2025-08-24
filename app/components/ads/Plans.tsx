import Imaged from '~/utils/Imaged'

type componentProps = {
  plan: string 
  price: string 
  bg?: boolean 
  pad?: boolean
  image: string
}

const Plans = ({plan, price,image,bg=true,pad=true}: componentProps) => {
  return (
    <div 
    className={`w-full ${bg ?'bg-[#f9fafb]':''} main py-4 ${pad ? 'px-3':''} flex items-center justify-between`}>
       <div className="flex items-center gap-3">
        <Imaged src={image} width={20} height={20} alt='NSpare'/>
       <div className="font-bold text-[.8rem]">{plan}</div>
       </div>
        <div className="text-[.9rem]">{price}</div>
    </div>
  )
}

export default Plans