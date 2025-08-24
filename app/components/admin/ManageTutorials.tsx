


import React, { useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5';
import TutorialModal from './TutorialModal';
import { useQuery } from '@tanstack/react-query';
import { Apis, fetchUrl } from '~/services/Apis';
import Formbutton from '~/utils/Formbutton';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Pags } from '~/utils/functions';
import Imaged from '~/utils/Imaged';
import type { videoProps } from 'global';




const Headers = [
    "Title", 'Language', "User Type", "URL"
]


const ManageTutorials = () => {
    const [opened, {close, open}] = useDisclosure(false)
    const [single, setSingle] = useState<videoProps>({})
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['admin-all-tutorials'],
        queryFn: async () => await fetchUrl(Apis.webs.all)
    })

    const closeview = () => {
        close()
    }

    function handleOpen() {
        open()
        setSingle({})
    }

    function handleEdit(values: videoProps) {
        open()
        setSingle(values)
    }

    if (isLoading) return <div>Loading...</div>
    return (
        <div className="w-full rounded-xl py-4 my-10 border">
            <div className="grid grid-cols-1 md:grid-cols-7 w-full px-4">
                <div className="flex items-center gap-3 w-full md:col-span-5">
                    <div className="text-[1.4rem]">Tutorials</div>
                    <div className="p-2 bg-[#f9f5ff] text-[.7rem] text-[#6941C6] rounded-full ">100 Tutorials
                    </div>
                </div>
                <div className="md:col-span-2">
                    <Formbutton title="Add Tutorial" onClick={handleOpen} />
                </div>
            </div>


            <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
                <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
                    <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
                        <tr className='w-full border'>
                            {Headers.map((item: any, index: any) => (
                                <th scope="col" className=" px-6 py-3" key={index}>
                                    <div className="">
                                        <div className="flex items-center gap-3">
                                            {index === 0 ? <Imaged src={`/admin/checkbox.svg`} className='size-10' /> : ''}
                                            <div className="checkbox-all-search font-light " >{item}</div>
                                        </div>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data?.results?.map((item: videoProps, i: number) => {
                            const isEven = i % 2 === 0;
                            return (
                                <tr
                                    onClick={() => handleEdit(item)}
                                    key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                    <td className="px-4 py-4 ">
                                        <div className="flex items-center gap-3 w-full">
                                            <Imaged src={`/admin/checkbox.svg`} className="size-10" />
                                            <div className="flex items-center gap-3">
                                                <div className="">{item.title}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td scope="row" className=" px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap ">
                                        {item.language?.toUpperCase()}
                                    </td>
                                    <td className="px-6 py-4 text-sm uppercase">
                                        {item.user_type?.replace("_", " ")}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        {item.video_url?.slice(0, 20)}...
                                    </td>
                                </tr>

                            )

                        })}

                    </tbody>
                </table>
                <div className="flex items-center justify-between w-11/12 mx-auto py-3">
                    <div className="border text-slate-500 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <IoArrowBack className='mt-1' /> <div className="">previous</div>
                    </div>
                    <div className="flex item-center gap-3">
                        {Pags.map((item: any, index: any) => (
                            <div key={index} className={`px-2.5 py-1 cursor-pointer rounded-lg ${index === 0 ? 'bg-primary-light text-primary font-semibold' : ''}`}>
                                {item}
                            </div>
                        ))}
                    </div>
                    <div className="border border-slate-600 py-2 px-3 w-fit rounded-lg capitalize flex item-center gap-3">
                        <div className="">next</div> <IoArrowForward className='mt-1' />
                    </div>
                </div>
            </div>

                <Modal opened={opened} onClose={close} withCloseButton={true}>
                    <TutorialModal
                        closeview={closeview}
                        data={single}
                        refetch={refetch}
                    />
                </Modal>
        </div>
    )
}

export default ManageTutorials