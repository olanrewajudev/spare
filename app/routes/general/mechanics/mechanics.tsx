
import AllMechanics from '~/components/general/AllMechanics';
import GetInTouch from '~/components/general/GetInTouch';
import Mechanics from '~/components/general/Mechanics';
import { Apis, clientFetchUrl } from '~/services/Apis';
import { LocalStates } from '~/utils/functions';
import { Menu, MenuItem } from '@mui/material';
import React, { Suspense, useCallback, useEffect, useState } from 'react'
import { LuMapPin } from 'react-icons/lu';
import { SlArrowDown } from 'react-icons/sl';
import { useNavigate, useSearchParams } from 'react-router';
import type { businessProps, mechanicProps } from 'global';

type dataProps = {
    results?: businessProps[]
    next?: number
    previous?: number
    count?: number
}

type prioritiesProps = {
    results?: mechanicProps[]
    next?: number
    previous?: number
    count?: number
}

function MechanicPage() {
    const navigate = useNavigate()
    const [search,] = useSearchParams()
    const [data, setData] = useState<dataProps>({})
    const [priorities, setPriorities] = useState<prioritiesProps>({})
    const [isLoading, setIsLoading] = useState(true)
    const [form, setForm] = useState({
        title: search.get('service_address') ?? 'Lagos'
    })
    const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    
    const FetchData = useCallback(async (value: string) => {
        setIsLoading(true)
        try {
            const response = await clientFetchUrl(`${Apis.marketplace.mechanics}${value ? `?state=${value}` : ''}`)
            const getPriorities = await clientFetchUrl(Apis.marketplace.mechanic_service_listing)
            const returnListings: prioritiesProps = {results: [], count: response.count, next: response.next, previous: response.previous}
            getPriorities.results?.map((ele: {service:{mechanic: number}, payment_status: string}) => {
                const findData = response.results?.find((item: {id: number}) => (item.id === ele.service.mechanic && ele.payment_status?.toLowerCase() === 'success'))
                if(findData) {
                    return returnListings.results?.push(findData)
                }
            })
            setPriorities(returnListings)
            return setData(response)
        } catch (error) {
            return console.log(error)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        FetchData(search.get('service_address') ?? '')
    }, [FetchData, search])

    const pushToForm = (city: {name: string}) => {
        setForm({
            ...form,
            title: city.name
        })
        handleClose()
        // update the search params 
        const detail = {
            "car_details": search.get('car_details'),
            "service_address": city.name,
            "vehicle_make": search.get('vehicle_make'),
            "vehicle_model": search.get('vehicle_model'),
            "vehicle_year": search.get('vehicle_year'),
            "service": search.get('service'),
        }

        navigate(`?car_details=${detail.car_details}&service_address=${detail.service_address}&vehicle_make=${detail.vehicle_make}&vehicle_model=${detail.vehicle_model}&vehicle_year=${detail.vehicle_year}&service=${detail.service}`)
        return FetchData(city.name)
    }


    const backgroundStyle = {
        backgroundImage: 'url(/mechanic/bg.svg)',
        backgroundSize: 'cover',
        width: '100%',
        height: 'fit',
        backgroundRepeat: 'no-repeat'
    };
    if (isLoading) 
        return (
            <div className='w-full h-fit pb-3  '>
                <div className="w-full py-5 flex-col px-2 pb-10 bg-[#4a1b4a] flex items-center justify-center " style={backgroundStyle}>
                    <div className="w-fit mx-auto border-white h-full md:mb-10 mb-5 mt-[8%] flex items-center justify-center flex-col">
                        <div className="w-full h-full text-center mt-6 text-white ">
                            <h1 className='mb-16  w-[80%] mx-auto md:text-center text-left font-bold  md:text-[2rem] text-xl dis '>Discover top rated mechanics near you</h1>
                            <div className="flex items-center gap-3 justify-center relative">
                                <div className='text-left flex text-[20px] '>top 4 mechanics based on your location</div>
    
                                <div className="">
                                    <button
                                        id="basic-button"
                                        aria-controls={open ? 'basic-menu' : undefined}
                                        aria-haspopup="true"
                                        aria-expanded={open ? 'true' : undefined}
                                        onClick={handleClick}
                                        className="border rounded-lg p-1 bg-primary-light cursor-pointer text-primary">
                                        <div className="border rounded-lg p-1 flex items-center gap-3">
                                            <LuMapPin className='text-zinc-400' />
                                            <div className="ml-3">{form.title}</div>
                                            <SlArrowDown className='text-xs text-zinc-400' />
                                        </div>
                                    </button>
                                </div>
                                <div>
                                    <Menu
                                        id="basic-menu"
                                        anchorEl={anchorEl}
                                        open={open}
                                        onClose={handleClose}
                                        className="h-[30rem]"
                                        MenuListProps={{
                                            'aria-labelledby': 'basic-button',
                                        }}
                                    >
                                        {LocalStates.map((city, i) => (
                                            <MenuItem onClick={() => pushToForm(city)} className="mb-2 shadow-sm text-black cursor-pointer" key={i}>
                                                <h3>{city.name}</h3>
                                            </MenuItem>
                                        ))}
                                    </Menu>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='my-20 text-center text-primary'>Loading Data...</div>
                </div>
                <AllMechanics
                    data={{
                        count: data.count ?? 0,
                        results: data.results ?? []
                    }}
                    params={search}
                    FetchData={FetchData}
                    isLoading={isLoading}
                />
                <GetInTouch />
            </div>
        )


    return (
        <div className='w-full h-fit pb-3  '>
            <div className="w-full py-5 flex-col px-2 pb-10 bg-[#4a1b4a] flex items-center justify-center " style={backgroundStyle}>
                <div className="w-fit mx-auto border-white h-full md:mb-10 mb-5 mt-[8%] flex items-center justify-center flex-col">
                    <div className="w-full h-full text-center mt-6 text-white ">
                        <h1 className='mb-16  w-[80%] mx-auto md:text-center text-left font-bold  md:text-[2rem] text-xl dis '>Discover top rated mechanics near you</h1>
                        <div className="flex items-center gap-3 justify-center relative">
                            <div className='text-left flex text-[20px] '>top 4 mechanics based on your location</div>

                            <div className="">
                                <button
                                    id="basic-button"
                                    aria-controls={open ? 'basic-menu' : undefined}
                                    aria-haspopup="true"
                                    aria-expanded={open ? 'true' : undefined}
                                    onClick={handleClick}
                                    className="border rounded-lg p-1 bg-primary-light cursor-pointer text-primary">
                                    <div className="border rounded-lg p-1 flex items-center gap-3">
                                        <LuMapPin className='text-zinc-400' />
                                        <div className="ml-3">{form.title}</div>
                                        <SlArrowDown className='text-xs text-zinc-400' />
                                    </div>
                                </button>
                            </div>
                            <div>
                                <Menu
                                    id="basic-menu"
                                    anchorEl={anchorEl}
                                    open={open}
                                    onClose={handleClose}
                                    className="h-[30rem]"
                                    MenuListProps={{
                                        'aria-labelledby': 'basic-button',
                                    }}
                                >
                                    {LocalStates.map((city, i) => (
                                        <MenuItem onClick={() => pushToForm(city)} className="mb-2 shadow-sm text-black cursor-pointer" key={i}>
                                            <h3>{city.name}</h3>
                                        </MenuItem>
                                    ))}
                                </Menu>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full">
                    <Mechanics 
                    data={priorities.results ?? []}
                    params={search.toString()} />
                </div>
            </div>
            <AllMechanics data={{count: data.count ?? 0, results: data.results ?? []}} params={search} FetchData={FetchData} />
            <GetInTouch />
        </div>
    )
}



export default MechanicPage
