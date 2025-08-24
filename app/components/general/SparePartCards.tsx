import Imaged from '~/utils/Imaged';


type componentProps = {
    image: string 
    desc: string 
    width: number 
    height: number
}

const SparePartCards = ({image,desc,width,height}: componentProps) => {
 
    const backgroundStyle = {
        backgroundImage: 'url(/spare-parts/rect.png)',
        width: '288px',
        height: '25.25rem',
        bacgroundSize:'cover',
        backgroundRepeat: 'no-repeat'
    };
    return (
        <div style={backgroundStyle} className="mx-auto bg-[#4A1B4A] mt-5 relative rounded-md ">
            <div className=" text-white flex w-full items-center flex-col rounded-md pt-8">
                <h1 className='text-[1.5rem] italic  font-bold'>20% Discount</h1>
                <div className="mt-5">
                    <Imaged className=" " style={{width, height}} src={image} />
                </div>
            </div>
            <div className="w-full  mt-auto cut text-white ">
                <div className="w-11/12 mx-auto flex items-center flex-col gap-4">
                    <p className="w-full text-[1rem] mx-auto mt-4 text-center ">{desc}</p>
                    <button className=' py-2.5 bg-white text-black w-2/4 mx-auto font-bold rounded-lg'>Get it now</button>
                </div>
            </div>

        </div>
    )
}

export default SparePartCards