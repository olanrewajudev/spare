


import { Apis, fetchUrl } from "~/services/Apis"
import Imaged from "~/utils/Imaged"
import { useQuery } from "@tanstack/react-query"
import moment from "moment"
import { Suspense, useCallback, useEffect, useState } from "react"
import { IoCheckmarkDoneOutline } from "react-icons/io5"
import { useSelector } from "react-redux"
import ChatForm from "../general/ChatForm"
import { FaEllipsisV } from "react-icons/fa"
import { FaArrowLeft } from "react-icons/fa6"
import { scrollToBottom } from "~/utils/functions"
import { Image } from "antd"
import { useNavigate, useSearchParams } from "react-router"
import type { RootState } from "~/lib/store"

type postureProps = {
  users?: string[]
  name?: string
}

type chatProps = {
  name?: string
}

function MechsMessagesPageComponent() {
  const SearchConstant = 'data'

  const [searchParams,] = useSearchParams()
  const { profile } = useSelector((state: RootState) => state.data)
  const roomId = searchParams.get(SearchConstant)
  const router = useNavigate()
  const [chats, setChats] = useState<chatProps>({})
  const [posture, setPosture] = useState<postureProps>({})
  const [views, setViews] = useState(false)
  const [allChats, setAllChats] = useState<chatProps[]>([])

  const { data, isLoading } = useQuery({
    queryKey: ['auth_mechanic_messages'],
    queryFn: async () => {
      const response = await fetchUrl(`${Apis.conversations.all}`)
      return response
    }
  })

  const FetchChats = useCallback(async () => {
    try {
      if (roomId) {
        const response2 = await fetchUrl(`${Apis.conversations.all}${roomId}/`)
        setChats(response2)
        setAllChats(response2.group_messages)

        const sacred = response2?.members?.filter((ele: string) => ele !== `${profile?.first_name} ${profile?.last_name}`)

        let membersName = ""
        if (response2?.members?.length < 2) {
          membersName = response2?.members?.find((ele: {id: number}) => ele.id !== profile?.id)
        } else {
          membersName = `${sacred?.slice(0, 2).join(', ')}${sacred.length > 1 ? `... +${sacred.length - 2}` : ''}`
        }
        setPosture({
          name: membersName,
          users: sacred?.slice(0, 2)
        })
      }
    } catch (error) {
      //
    } finally {
      scrollToBottom()
    }
  }, [roomId, profile])

  useEffect(() => { FetchChats() }, [FetchChats])

  async function OpenRoomMessages(item: any) {
    router(`?${SearchConstant}=${item.id}`)
    FetchChats()
    scrollToBottom()
  }


  function ChatSidePop() {
    return (
      <div className={`absolute top-0 right-0 ${views ? 'w-32' : 'w-0'} bg-white z-10 h-full`}></div>
    )
  }

  function SendbackData(values: {name: string}) {
    setAllChats([...allChats, values])
    scrollToBottom()
  }


  return (
    <div className="lg:w-11/12 mx-auto lg:mt-3">
      <div className=" flex items-start gap-8 ">
        <div className={`lg:w-[30%] w-full ${roomId ? 'hidden lg:block' : ''}`}>
          <div className="px-4">
            <div className="font-bold text-[1.5rem]">Messages</div>
            <div className="mt-5 flex items-center gap-6 text-[.7rem]">
              <button className='px-3 py-2.5 bg-[#dfdfdf] rounded-md'>Unread <span className='px-3 py-2 rounded-full bg-[#d0cece]'>200</span></button>
              <button>Read</button>
              <button>All</button>
            </div>
            <div className="bg-[#f4f4f4] my-3 w-full h-0.5 rounded-full"></div>
          </div>
          {isLoading && <>
            {new Array(10).fill(0).map((_, index) => (
              <div className={`flex items-center cursor-pointer justify-around lg:gap-3  py-5 px-3 animate-pulse  bg-slate-50 mb-2`} key={index}>
                <div> <div className="size-16 bg-slate-200 rounded-full"></div> </div>
                <div className="md:w-[70%]">
                  <div className="h-5 bg-slate-200 rounded-sm w-2/5 mb-2"></div>
                  <div className="bg-slate-200 h-5 w-3/5 rounded-sm"></div>
                </div>
                <div className=" md:w-[20%]">
                  <div className="h-5 w-3/5 bg-slate-200 rounded-sm mb-2 ml-auto"></div>
                  <div className="bg-slate-200 size-5 ml-auto rounded-full py-1 px-1.5"></div>
                </div>
              </div>
            ))}
          </>}
          {!isLoading && data?.results?.map((item: any, i: any) => {
            let membersName = ""
            if (item?.members?.length < 2) {
              membersName = item?.members?.find((ele: {id: number}) => ele.id !== profile?.id)?.full_name
            } else {
              membersName = `${item?.members?.slice(0, 2).map((ele: {full_name: string}) => ele.full_name).join(', ')}... + ${item?.members?.length - 2}`
            }
            return (
              <div onClick={() => OpenRoomMessages(item)} className={`flex items-center cursor-pointer justify-around gap-1 lg:gap-3  py-5 px-3 border-b`} key={i}>
                <div className="relative size-16"> <Imaged src={`${item?.avatars[0]}`}className="rounded-full object-cover" alt='NSpare' /> </div>
                <div className="lg:w-[70%] mr-auto">
                  <div className="font-bold">{membersName}</div>
                  <div className="text-[#979999] text-[.8rem]">{item?.latest_message?.content?.slice(0, 30)}...</div>
                </div>
                <div className=" md:w-[20%]">
                  <div className="text-[.7rem] mb-1 text-[#979999] truncate">{moment(item?.latest_message?.created_at).format('hh:mm a')}</div>
                  <div className="bg-primary-light w-fit ml-auto rounded-full text-xs text-primary py-1 px-1.5">0</div>
                </div>
              </div>
            )
          })}
        </div>
        {!roomId && <div className="hidden lg:flex border h-[36rem] items-center justify-center rounded-sm w-[70%]">
          <div className="w-[60%] mx-auto h-32 ">
            <div className="flex items-center flex-col gap-2">
              <Imaged src={`/mechuser/message-square.svg`} width={48} height={48} alt='NSpare' />
              <div className="mechcol ">Choose a chat to display</div>
              <div className="text-[.7rem]">Your chat would be displayed here when you choose a customer’s message</div>
            </div>
          </div>
        </div>}
        {roomId && <div className="border py-0 h-[36rem] rounded-sm lg:w-[70%] w-full relative">
          <ChatSidePop />
          <div className="relative">
            <div className="flex items-center border-b mb-2 gap-2 justify-between">
              <div className="cursor-pointer h-[4rem] w-full sticky">
                <div className="flex items-center w-11/12 mx-auto gap-2 h-full">
                  <div className="flex items-center gap-2 justify-center">
                    <FaArrowLeft onClick={() => router('?')} className="text-xl" />
                    {posture?.users?.map((item: any, index: any) => (
                      <div key={index} className={`${index > 0 ? '-ml-5' : ''}`} style={{ zIndex: 4 - index }}>
                        <div className="size-12 rounded-full uppercase border-2 border-white shadow-xl bg-white flex items-center justify-center font-bold">{item?.charAt(0)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="font-bold">{posture?.name}</div>
                </div>
              </div>
              <div className="w-fit p-3 hover:bg-slate-100 rounded-full transition-all mr-2 cursor-pointer ml-auto"> <FaEllipsisV /> </div>
            </div>
            <div className="mt-1 h-[26rem] w-full overflow-y-auto scrolls overflow-x-hidden pb-10 chatbody-container scroll-smooth">
              <div className="w-11/12 mx-auto">
                <div className="flex gap-2 flex-col">
                  {allChats?.map((item: any, index: any) => (
                    <div className="" key={index}>
                      <div className={`${item?.sender?.id !== profile?.id ? 'w-fit lg:w-fit mr-auto' : 'w-fit lg:w-fit ml-auto'} px-1 py-2.5 rounded-md bg-[#f0f1f2] text-[0.85rem]`}>
                      {item?.attachment && <div className="relative w-[10rem] max-w-full h-[10rem] max-h-full">
                        <Imaged src={item?.attachment} className="object-cover rounded-md"/>
                      </div>}
                      <div className=" whitespace-pre-wrap">{item.content}</div>
                      <div className="text-[0.65rem] w-fit ml-auto flex items-center gap-2">{moment(item?.created_at).format('hh:mm a')} <IoCheckmarkDoneOutline className='text-primary' /> </div>
                    </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <ChatForm chattype='normal' receipient={chats?.name || ''} SendbackData={SendbackData} close={() => {}} />
          </div>
        </div>}

      </div>
    </div>
  )
}

function MessagingChats() {
  return (
    <div>
      <Suspense>
        <MechsMessagesPageComponent />
      </Suspense>
    </div>
  )
}

export default MessagingChats