import Imaged from '~/utils/Imaged'



const AdsCard = ({title}: {title: string}) => {
  return (
    <div className='border w-full px-4 py-3 rounded-xl'>
      <div className="flex items-start gap-1 flex-col">
            <div className="text-[.8rem] mechcol">{title}</div>
            <div className="text-[1.2rem]">4000</div>
            <div className="flex items-center gap-1 px-1 py-1.5 rounded-full bg-green-100">
              <Imaged src={`/mechuser/arrow-up-green.svg`} width={13.82} height={13.82} alt='NSpare'/>
              <div className="text-[#6db697] text-[.6rem]">
              20.91% from last 2 day
              </div>
            </div>
      </div>
    </div>
  )
}

export default AdsCard