


type componentProps = {
    title?: string 
    desc?: string 
    span1?: string 
    span2?: string 
    checkdiv?: boolean
}
const ServiceComponent = ({ title, desc,span1,span2, checkdiv=false }: componentProps) => {
   
    return (
        <div className="flex w-full  items-center flex-col  text-[#4A1B4A]">
            <div className="w-full flex border-b-2 py-5 justify-between  ">
                <div className="flex items-center justify-between w-11/12 mx-auto">
                    <div className="text-[.9rem]">{title}</div>
                    {!checkdiv ? <div className="font-bold text-right">{desc}</div>
                    :<div className="text-right">
                        <span className='font-bold'>{span1}</span>
                        <span className='text-right'>{span2}</span>
                    </div>}
                </div>
            </div>
        </div >
    )
}

export default ServiceComponent