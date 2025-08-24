import { Link } from "react-router";
import Imaged from "~/utils/Imaged";
import { ServicesPage } from "~/utils/pageUtils";

export default function page() {
    return (
        <div>
            <div className="servicebg h-fit lg:h-[90.6dvh] w-full overflow-hidden">
                <div className="flex items-center h-fit -mt-6 lg:mt-0 overflow-hidden">
                    <div className="serviceleft w-full h-fit lg:h-[89dvh] lg:w-[55%] lg:backdrop-blur-md overflow-hidden">
                        <div className="bg-black/20 lg:bg-traNSparent h-full w-full">
                            <div className="w-11/12 lg:w-4/5 mx-auto flex flex-col justify-center gap-5 pt-20">
                                <div className="text-4xl md:text-6xl lg:text-[3.4rem] text-white font-semibold leading-10 lg:leading-[4.5rem]">Connecting Car Owners with Trusted Solutions</div>
                                <div className="text-xl md:text-2xl leading-7 lg:leading-8 text-white font-extalight">At NSpare, we offer a range of services tailored to meet the diverse needs of car owners and businesses in the automotive aftermarket. Our goal is to provide hassle-free solutions that enhance the overall experience of vehicle maintenance and repair.</div>
                                <div className="">
                                    <Link to="">
                                        <Imaged src="/services/img3.svg" width={190} height={100} alt="NSpare" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className=""></div>
                </div>
            </div>
            <div className="w-11/12 mx-auto lg:w-10/12">
                <div className="flex items-center justify-center flex-col py-20 gap-7">
                    <div className="text-xs font-medium text-primary mt-5">Our services</div>
                    <div className="font-semibold text-3xl lg:text-4xl text-center">What we offer at NSpare</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {ServicesPage.map((item: any, index: any) => (
                        <div className='flex flex-col items-center justify-center gap-3' key={index}>
                            <Imaged src={item.img} width={50} height={100} alt="NSpare" />
                            <div className="font-semibold text-xl">{item.title}</div>
                            <div className="text-center font-extralight text-slate-600 text-lg">{item.content}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
