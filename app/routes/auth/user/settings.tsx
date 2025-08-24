import { MenuItem, Modal } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"
import type { profileProps } from "global"
import moment from "moment"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "sonner"
import VehicleForm from "~/components/user/VehicleForm"
import { dispatchProfile } from "~/lib/reducer"
import type { RootState } from "~/lib/store"
import { Apis, fetchUrl, patchUrl } from "~/services/Apis"
import Formbutton from "~/utils/Formbutton"
import Forminput from "~/utils/Forminput"
import { CatchError } from "~/utils/functions"
import HandleImageUploadComponent from "~/utils/HandleImageUploadComponent"
import Imaged from "~/utils/Imaged"

const GenderOptions = [{ title: 'MALE', value: 'Male' }, { title: 'FEMALE', value: 'Female' }]


function SettingsPage() {
    const dispatch = useDispatch()
    const [opened, { close, open }] = useDisclosure(false)
    const { profile } = useSelector((state: RootState) => state.data)
    const [forms, setForms] = useState<profileProps>({
        first_name: profile?.first_name ?? '',
        last_name: profile?.last_name ?? '',
        gender: profile?.gender ?? GenderOptions[0].value,
        phone_number: profile?.phone_number ?? '',
    })
    const [image, setImage] = useState<{ img: any; file: any }>({
        img: '',
        file: null
    });
    const [error, setError] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    const [singles, setSingles] = useState({})

    function handleForms(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        setForms({
            ...forms, [e.target.name]: e.target.value
        })
    }

    async function HandleProfileSubmission() {
        try {
            if (!forms.first_name) return setError({ tag: 'first_name', content: `First name is required` })
            if (!forms.last_name) return setError({ tag: 'last_name', content: `Last name is required` })
            if (!forms.gender) return setError({ tag: 'gender', content: `Gender is required` })
            if (!forms.phone_number) return setError({ tag: 'phone_number', content: `Phone Number is required` })
            setError({ tag: '', content: '' })

            const formdata = new FormData()
            formdata.append("first_name", forms.first_name)
            formdata.append("last_name", forms.last_name)
            formdata.append("phone_number", forms.phone_number)
            formdata.append("gender", forms.gender)
            if (image.file) { formdata.append("profile_image", image.file) }
            setLoading(true)
            const response = await patchUrl(`${Apis.user_profile.update_me}`, formdata)
            dispatch(dispatchProfile(response.data))
            setImage({ img: null, file: null })
            toast.success("Profile account updated")
        } catch (error) {
            toast.error(`${CatchError(error)}`)
        } finally {
            setLoading(false)
        }
    }

    function OpenVehicleModal(item: any) {
        setSingles(item)
        open()
    }

    function OpenNewVehicleModal(item: any) {
        setSingles({})
        open()
    }


    const { data, isLoading, refetch } = useQuery({
        queryKey: ['user-settings-auth'],
        queryFn: async () => {
            const response = await fetchUrl(Apis.user_vehicles.my_vehicles)
            return response
        }
    })

    if (isLoading) return <div>Loading...</div>
    return (
        <>
            <Modal opened={opened} onClose={close} title="Manage Vehicle Information">
                <VehicleForm singles={singles} refetch={refetch} onClose={close} />
            </Modal>
            <div className="h-[12.5rem] ic12"></div>
            <div className="w-11/12 mx-auto lg:w-10/12">
                <div className="flex flex-wrap gap-4 -mt-10">
                    <div className="size-32 relative"> <Imaged src={`${profile?.profile_image}`}className="object-cover rounded-full" /> </div>
                    <div className=" self-center">
                        <div className="text-3xl">{profile?.full_name}</div>
                        <div className="text-slate-500">{profile?.category?.split('_')?.join(" ")}</div>
                    </div>
                </div>
                {/* =========================== profile =============================== */}
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 border-b py-3 mb-3">
                        <div className="">
                            <div className="text-lg">Personal info</div>
                            <div className="text-slate-500">Update your photo and personal details here.</div>
                        </div>
                        <div className="w-fit ml-auto">
                            <div className="flex items-center gap-5">
                                <div className="mt-5"><button className="border border-slate-400 rounded-lg text-xs capitalize py-2.5 px-4">cancel</button></div>
                                {/* <button className="bg-purple text-white rounded-lg text-xs capitalize py-2 px-4">save</button> */}
                                <Formbutton title="Save" className={'!py-2 bg-purple'} onClick={HandleProfileSubmission} loading={loading} />
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 border-b py-3">
                        <div className="">Name</div>
                        <div className="flex items-center gap-5">
                            <Forminput
                                isError={error.tag === 'first_name' ? error.content : ''}
                                name="first_name"
                                value={forms.first_name}
                                onChange={handleForms}
                                placeholder="Darasimi" />
                            <Forminput
                                isError={error.tag === 'last_name' ? error.content : ''}
                                name="last_name"
                                value={forms.last_name}
                                onChange={handleForms}
                                placeholder="Michael" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 border-b py-3">
                        <div className="">Gender</div>
                        <div className="">
                            <Forminput
                                isError={error.tag === 'gender' ? error.content : ''}
                                name="gender"
                                value={forms.gender}
                                onChange={handleForms}
                                formtype='select'>
                                {GenderOptions.map((item, index) => (
                                    <MenuItem key={index} value={item.value}>{item.title}</MenuItem>
                                ))}
                            </Forminput>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 border-b py-3">
                        <div className="">Phone Number</div>
                        <div className="">
                            <Forminput
                                isError={error.tag === 'phone_number' ? error.content : ''}
                                name="phone_number"
                                value={forms.phone_number}
                                onChange={handleForms}
                                placeholder="Michael" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 border-b py-3">
                        <div className="">
                            <div className="">Your photo</div>
                            <div className="text-slate-500">This will be displayed on your profile.</div>
                        </div>
                        <div className="">
                            <div className="flex gap-3">
                                <div> <div className="self-start size-12 relative"><Imaged src={profile?.profile_image} className="rounded-full object-cover" /></div></div>
                                <HandleImageUploadComponent image={image} setImage={setImage} isError={error.tag === 'image' ? error.content : ''} />
                            </div>
                        </div>
                    </div>
                </div>
                {/* ==================================== car management =============================== */}
                <div>

                    <div className="grid grid-cols-2 border-b py-3 mb-3">
                        <div className="">
                            <div className="text-lg">Your car info</div>
                            <div className="text-slate-500">Update details of your car here</div>
                        </div>
                        <div className="w-fit ml-auto">
                            <div className="flex items-center gap-5">
                                <button onClick={OpenNewVehicleModal} className="bg-purple text-white rounded-lg text-xs capitalize py-2 px-4">Add Vehicle</button>
                            </div>
                        </div>
                    </div>

                    <div className='w-full'>
                        <div className="border relative overflow-x-auto shadow-none sm:rounded-lg">
                            <table className="w-full text-md text-left rtl:text-right text-gray-500 ">
                                <thead className="text-sm text-left  text-gray-600  capitalize bg-white">
                                    <tr>
                                        <th scope="col" className="w-[15%] px-4">
                                            <div className="flex items-center gap-3">
                                                <input id="checkbox-all-search" type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100" />
                                                <div className="checkbox-all-search font-light truncate" >Brand</div>
                                            </div>
                                        </th>
                                        <th scope="col" className="px-6 w-[30%] py-3 truncate">
                                            Model
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Year
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            Date Added
                                        </th>
                                        <th scope="col" className="px-6 py-3 truncate">
                                            <div className="lg:hidden">options</div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.results?.map((item: any, i: any) => {
                                        const isEven = i % 2 === 0;
                                        return (
                                            <tr onClick={() => OpenVehicleModal(item)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                                                <td className="w-4 p-4 ">
                                                    <div className="flex items-center gap-3">
                                                        <input id="checkbox-all-search" type="checkbox" className="w-4 h-4 text-blue-600 bg-gray-100" />
                                                        <div className="checkbox-all-search text-xs truncate" >{item.brand}</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {item?.model}
                                                </td>
                                                <td className="px-6 py-4 truncate">
                                                    {item?.year}
                                                </td>
                                                <th scope="row" className=" py-4 truncate font-medium text-gray-900 whitespace-nowrap ">
                                                    <div className="flex items-left flex-col text-sm">
                                                        <div className="">{moment(item.created_at).format('MMM DD, YYYY')}</div>
                                                        <div className="">{moment(item.created_at).format('hh:mm a')}</div>
                                                    </div>
                                                </th>
                                                <td className="px-6 py-4">
                                                    <Imaged src={`/mechuser/vertical.svg`} className='cursor-pointer' width={20} height={70} alt='NSpare' />
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 border-b py-3 my-3">
                    <div className="">
                        <div className="text-lg">Feedback & Support</div>
                    </div>
                </div>
                <div className="grid grid-cols-2 border-b py-3 mb-3">
                    <div className="">
                        <div className="text-lg">Feedback</div>
                        <div className="text-slate-500">Leave feedback on your NSpare experience here</div>
                    </div>
                </div>
                <div className="py-3">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="">Feedback</div>
                        <div className="lg:col-span-2">
                            <Forminput formtype='textarea' placeholder="Feedback here..." />
                            <div className="text-sm text-slate-400">275 characters left</div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 py-3 mb-3">
                        <div className=""></div>
                        <div className="w-fit ml-auto">
                            <div className="flex items-center gap-5">
                                <button className="border border-slate-400 rounded-lg text-xs capitalize py-2 px-4">cancel</button>
                                <button className="bg-purple text-white rounded-lg text-xs capitalize py-2 px-4">save</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 border-b py-3 mb-3">
                    <div className="">
                        <div className="text-lg">Support</div>
                        <div className="text-slate-500">Also reach out to us for any issues you have using NSpare</div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 pt-3">
                    <div className="">Issue title</div>
                    <div className="">
                        <Forminput placeholder="Say something" />
                    </div>
                </div>
                <div className="py-3">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="">Message</div>
                        <div className="lg:col-span-2">
                            <Forminput formtype='textarea' placeholder="Support issue" />
                            <div className="text-sm text-slate-400">275 characters left</div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 py-3 mb-3">
                        <div className=""></div>
                        <div className="w-fit ml-auto">
                            <div className="flex items-center gap-5">
                                <button className="border border-slate-400 rounded-lg text-xs capitalize py-2 px-4">cancel</button>
                                <button className="bg-purple text-white rounded-lg text-xs capitalize py-2 px-4">save</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SettingsPage