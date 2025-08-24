
import { Swals } from '~/utils/functions';
import { Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import React from 'react'
import { IoChatbubbleEllipsesOutline } from 'react-icons/io5'
import { useSelector } from 'react-redux';
import ChatForm from './ChatForm';
import type { RootState } from '~/lib/store';


function ChatModals({receipient}: {receipient: string}) {
  const [opened, { open, close }] = useDisclosure(false);
  const { profile } = useSelector((state: RootState) => state.data)

  return (
    <div>
      <Modal opened={opened} onClose={close} title="" centered>
        <ChatForm chattype='modal' receipient={receipient} formtype="mech" close={close} />
      </Modal>
      {!profile?.id && <div onClick={() => Swals('Request failed', 'you have to login to send a message', 'error')} className="flex cursor-pointer items-center gap-2 bg-[#f4ebff] rounded-full w-fit px-2 py-1.5 text-[#4a1b4a] font-semibold">
        <IoChatbubbleEllipsesOutline className='text-sm' />
        <div className='text-sm'>chats</div>
      </div>}
      {profile?.id && <div onClick={open} className="flex cursor-pointer items-center gap-2 bg-[#f4ebff] rounded-full w-fit px-2 py-1.5 text-[#4a1b4a] font-semibold">
        <IoChatbubbleEllipsesOutline className='text-sm' />
        <div className='text-sm'>chats</div>
      </div>}

    </div>
  )
}

export default ChatModals