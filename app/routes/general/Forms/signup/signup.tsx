import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { Apis, clientFetchUrl } from '~/services/Apis'
import Imaged from '~/utils/Imaged'
import { SignupOptions } from '~/utils/pageUtils'

type componentProps = {
  value: string 
  label: string 
  img: string
}

export default function SignupPage() {

  const {data, isLoading} = useQuery({
    queryKey: ['home-signup-main-page'],
    queryFn: async () => await clientFetchUrl(Apis.auth.user_types) 
  })

  if(isLoading) return (
    <div>Loading...</div>
  )

  return (
    <div className="flex flex-col items-center max-w-md mx-auto h-full justify-center -mt-10 py-20 px-4">
        <div className='w-full h-full flex flex-col gap-3 justify-center'>
            <div className="w-fit mx-auto"><Imaged src="/images/logo.svg" width={130} height={100} alt="NSpare" /></div>
            <div className="font-semibold text-3xl text-center mt-8">Create an account</div>
            <div className="text-center font-extralight text-slate-500">Start your journey on NSpare as a car owner</div>
              
            {data.map((item: componentProps, index: number) => {
              const image = SignupOptions.find(ele => ele.content.includes(item.value))
              return (
                image && <Link to={`/signup/${item.value}/${item.label}`} key={index} className='flex items-center p-4 rounded-xl gap-10 bg-[#F9F5FF] mb-6 cursor-pointer'>
                    <div className="ml-10"> <Imaged src={image?.img} width={100} height={100} alt="NSpare" /> </div>
                    <div className="text-primary">{item.label}</div>
                </Link>
            )})}
        </div>
    </div>
  )
}
