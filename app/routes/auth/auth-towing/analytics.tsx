import { useQuery } from "@tanstack/react-query"
import { Apis, fetchUrl } from "~/services/Apis"
import { NairaSign } from "~/utils/functions"
import Imaged from "~/utils/Imaged"

export default function TowingAnalyticsPage() {

    const { data, isLoading } = useQuery({
        queryKey: ['auth-user_towing_orders-appointments-analytics'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.towing_service.appointments)
            const response3 = await fetchUrl(Apis.finance.my_wallet)
            const response4 = await fetchUrl(Apis.finance.wallet_bank_account)
            const response2 = await fetchUrl(Apis.towing_service.appointments_booking_insights)

            // get upcoming appointment 
            const upcoming = response.results.find((appointment: any) => appointment.status === 'Pending')
            return {
                all: response,
                insight: response2,
                wallet: response3,
                bank: response4.count > 0 ? response4.results[0] : false,
                upcoming: upcoming,
            }
        }
    })

    if (isLoading) return (
        <div>Loadig...</div>
    )

    
    return (
        <div className='w-11/12 lg:w-10/12 mx-auto'>
            <div className='my-10 grid grid-cols-1 xl:grid-cols-6 gap-3'>
                <div className='relative w-[180px] h-[180px] flex items-center justify-center mt-5 col-span-1'>
                    <Imaged src="/authtowing/Ring.svg"className="w-full h-full" />
                    <div className='flex flex-col gap-2 items-center'>
                        <div className='text-[0.65rem] text-zinc-600 font-[500]'>Your total revenue</div>
                        <div className='text-xl font-[600]'>{NairaSign}{data?.insight?.revenue?.overall_total?.toLocaleString() ?? 0}</div>
                    </div>
                </div>
                <div className='xl:col-span-2 relative'>
                    <Imaged src="/authtowing/chart1.svg"  width={900} height={900}/>
                </div>
                <div className='xl:col-span-2 w-full h-full relative'>
                    <Imaged src="/authtowing/chart2.svg"  width={900} height={900}/>
                </div>
                <div className='xl:w-[230px] xl:h-[230px] w-[280px] h-[280px] relative '>
                    <Imaged src="/authtowing/pie.svg"className="w-full h-full"  />
                </div>
            </div>
            <div className='flex flex-col gap-6 mt-20'>
                <div className='w-[100%] h-[17rem] relative shad rounded-xl'>
                    <Imaged src="/authtowing/chart3.svg"className="w-full h-full"  />
                </div>
                <div className='w-[100%] h-[17rem] relative shad rounded-xl'>
                    <Imaged src="/authtowing/chart4.svg" className="w-full h-full" />
                </div>
            </div>
        </div>
    )
}