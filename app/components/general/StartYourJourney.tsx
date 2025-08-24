
import { NoFaq } from '~/utils/pageUtils'
import { Link, useLocation } from 'react-router'

const StartYourJourney = () => {
    const {pathname} = useLocation()
    return (
        <div className="w-11/12 mx-auto lg:w-10/12">
            {NoFaq.includes(pathname) && <div className="bg-[#F9F5FF] py-14 rounded-xl h-fit flex items-center justify-center my-20">
                <div className="grid grid-cols-1 lg:grid-cols-5 w-11/12 mx-auto gap-10">
                    <div className="lg:col-span-4">
                        <div className="font-semibold text-4xl">Start your NSpare journey now</div>
                        <div className="font-light text-xl text-slate-500 w-4/5 leading-10 mt-5">Sign up now to access affordable repair services, genuine spare parts, and traNSparent transactions</div>
                    </div>
                    <div className="lg:col-span-1">
                        <div className="w-fit ml-auto">
                            <Link to="/signup" className='py-4 px-6 rounded-lg bg-primary text-white'>Get started</Link>
                        </div>
                    </div>
                </div>
            </div>}

        </div>
    )
}

export default StartYourJourney