 
import { dispatchProfile } from '~/lib/reducer'
import { Apis, patchUrl } from '~/services/Apis'
import Formbutton from '~/utils/Formbutton'
import Forminput from '~/utils/Forminput'
import { CatchError } from '~/utils/functions'
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent'
import Imaged from '~/utils/Imaged'
import { useDisclosure } from '@mantine/hooks'
import { MenuItem } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import type { RootState } from '~/lib/store'



const GenderOptions = [{ title: 'MALE', value: 'Male' }, { title: 'FEMALE', value: 'Female' }]
type ImageState = {
  img: string | null;
  file: any | null;
};

const SettingsPage = () => {
  const dispatch = useDispatch()
  const [opened, { close, open }] = useDisclosure(false)
  const { profile } = useSelector((state: RootState) => state.data)
  const [forms, setForms] = useState({
    first_name: profile?.first_name ?? '',
    last_name: profile?.last_name ?? '',
    gender: profile?.gender ?? GenderOptions[0].value,
    phone_number: profile?.phone_number ?? '',
  })
  const [image, setImage] = useState<ImageState>({ img: null, file: null });
  const [error, setError] = useState({ tag: '', content: '' })
  const [loading, setLoading] = useState(false)
  const [singles, setSingles] = useState({})

  function handleForms(e: { target: { name: any; value: any } }) {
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

  return (
    <div className='w-full'>

      <div className="h-[12.5rem] ic12"></div>
      <div className="w-11/12 mx-auto lg:w-10/12">
        <div className="flex flex-wrap gap-4 -mt-10">
          <div className="size-32 relative"> <Imaged src={`${profile?.profile_image}`} fill className="object-cover rounded-full" /> </div>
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
                <div> <div className="self-start size-12 relative"><Imaged fill src={profile?.profile_image} className="rounded-full object-cover" /></div></div>
                <HandleImageUploadComponent image={image} setImage={setImage} isError={error.tag === 'image' ? error.content : ''} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage