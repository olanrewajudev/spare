
import type { RootState } from '~/lib/store'
import BusinessFormSettings from '../general/BusinessFormSettings'
import { useSelector } from 'react-redux'
import type { businessFormProps } from 'global'



export default function ManageBusiness({data}: {data: businessFormProps}){
const {profile} = useSelector((state: RootState) => state.data)
  
  return (
    <BusinessFormSettings tag={profile.category || ''} data={data} />
  )
}