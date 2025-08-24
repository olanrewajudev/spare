import { Apis, postUrl } from '~/services/Apis'
import { CatchError, convertToBase64, CookieName, scrollToBottom, Swals } from '~/utils/functions'
import Imaged from '~/utils/Imaged'
import Cookies from 'js-cookie'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { FaPlus } from 'react-icons/fa6'
import { IoPaperPlaneOutline } from 'react-icons/io5'
import { PiX } from 'react-icons/pi'
import { useSelector } from 'react-redux'
import type { RootState } from '~/lib/store'
// import { EmojiPicker } from "react-emoji-search";

type componentProps = {
    chattype: string
    receipient: string
    close: () => void
    replyto?: string
    formtype?: string
    SendbackData?: (data: any) => void
}

function ChatForm({ chattype, receipient, close, replyto, formtype, SendbackData }: componentProps) {
    const { profile } = useSelector((state: RootState) => state.data);
    const textareaRef = useRef(null);
    const [content, setContent] = useState('');
    const [icons, setIcons] = useState(false);
    const [loading, setLoading] = useState(false);
    const [photo, setPhoto] = useState({
        img: null,
        file: null,
    });
    const imageRef = useRef<HTMLInputElement>(null);

    const messageQueue = useRef<any[]>([]); // To queue messages
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        const socket = new WebSocket(`https://api.dev.andspare.com/ws/messaging/${receipient}/?token=${Cookies.get(CookieName)}`);
        // const socket = new WebSocket(`ws://139.59.143.88:7070/ws/messaging/${receipient}/?token=${Cookies.get(CookieName)}`);
        socketRef.current = socket;

        socket.addEventListener("open", () => {
            console.log("WebSocket connection opened.");
            // Send any queued messages
            while (messageQueue.current.length > 0) {
                const message = messageQueue.current.shift();
                socket.send(JSON.stringify(message));
                scrollToBottom()
            }
        });

        socket.addEventListener("message", (event) => {
            const data = JSON.parse(event.data);
            if (SendbackData) {
                SendbackData(data);
            }
            console.log(data);
            scrollToBottom()
        });

        socket.addEventListener("error", (error) => {
            console.error("WebSocket error:", error);
            scrollToBottom()
        });

        socket.addEventListener("close", () => {
            console.log("WebSocket connection closed.");
            scrollToBottom()
        });

        return () => {
            socket.close();
        };
    }, [receipient, SendbackData]);

    function HandleUpload(e: any) {
        const file = e.target.files[0]
        if (!file) return Swals('Failed', 'upload a valid file', 'error')
        if (file.size > 2000000) return Swals('Failed', 'file must not exceed 2MB', 'error')
        if (!file.type.startsWith('image/')) return Swals('Failed', 'file must be a valid image file', 'error')
        const reads = new FileReader()
        reads.readAsDataURL(file)
        reads.onload = (result: any) => {
            setPhoto({
                img: result.target.result,
                file: file,
            })
        }
    }

    function ClosePhoto() {
        setPhoto({ img: null, file: null })
        if (imageRef.current) {
            imageRef.current.value = '';
        }
    }

    async function SubmitAction() {
        if (!photo.file && !content) return Swals('Error', 'Type a valid message', 'error')
        const imagefile = photo?.file ? await convertToBase64(photo.file) : null
        setLoading(true)
        try {
            scrollToBottom()
            setContent('')
            setPhoto({ img: null, file: null })
            if (imageRef.current) {
                imageRef.current.value = '';
            }

            if (chattype === 'modal') {
                const formdata = {
                    "receipient": receipient,
                    "initial_message": {
                        "attachment": imagefile,
                        "content": content,
                        "is_read": false,
                        "reply_to": replyto ?? null
                    },
                    "conversation_type": formtype ?? "mech"
                }
                await postUrl(Apis.conversations.all, (formdata))
                Swals('Message sent', 'Message sent, you can track all chats from your portal.', 'success')
                close()
            } else {
                const sendData = {
                    message: content,
                    attachment: imagefile ?? null,
                }
                if (socketRef.current?.readyState === WebSocket.OPEN) {
                    socketRef.current.send(JSON.stringify(sendData));
                } else if (socketRef.current?.readyState === WebSocket.CONNECTING) {
                    messageQueue.current.push(sendData); // Queue the message
                } else {
                    Swals('Error', 'WebSocket connection is not open.', 'error');
                }
            }
        } catch (error) {
            console.log(error)
            Swals('Request failed', CatchError(error), 'error')
        } finally {
            setLoading(false)
        }
    }

    // const InputEmojiHandler = val => {
    //     const textarea = textareaRef.current;
    //     const start = textarea.selectionStart;
    //     const end = textarea.selectionEnd;
    //     const newText = content.substring(0, start) + val + content.substring(end);
    //     setContent(newText);
    //     textarea.focus();
    // }
    return (
        <div>
            {icons &&
                <div className="h-[20rem] w-full absolute bottom-16 left-0">
                    {/* <EmojiPicker
                        onEmojiClick={(emoji) => InputEmojiHandler(emoji)}
                        emojiSize={24}
                        emojiSpacing={8}
                        styles={{
                            backgroundColor: "#fff",
                            height: "30rem"
                        }}
                    /> */}
                </div>}
            <form>
                {photo.img && <div className={`${chattype === 'modal' ? '' : 'absolute bottom-[5.6rem] w-full transition-all left-0'}`}>
                    <div className="relative">
                        <div className="absolute top-0 left-0 w-full bg-black/40 z-10 backdrop-blur-sm text-white p-3 flex items-center justify-between">
                            <PiX className='cursor-pointer w-fit ml-auto' onClick={ClosePhoto} />
                        </div>
                        <div className="relative w-full h-[13rem]">
                            <Imaged src={photo.img} className='object-contain' />
                        </div>
                    </div>
                </div>}
                <div className=" h-[5.6rem] border-t relative">
                    <div className="flex items-center gap-5 w-[95%]  h-full mx-auto">
                        <div className="flex items-center w-[80%] gap-2 h-full">
                            <div className='text-xl'>
                                <label className=' cursor-pointer'>
                                    <input ref={imageRef} onChange={HandleUpload} type="file" hidden />
                                    <FaPlus />
                                </label>
                            </div>
                            <textarea
                                value={content}
                                ref={textareaRef}
                                onChange={e => setContent(e.target.value)}
                                placeholder={`Enter message here`}
                                style={{ minHeight: '50px', maxHeight: '100px' }}
                                className='pl-2 border-none resize-none pt-2 outline-none text-[.9rem] w-full '></textarea>
                        </div>
                        <div className="flex items-center gap-10">
                            <Imaged onClick={() => setIcons(!icons)} src={`/mechuser/smile.svg`} className='cursor-pointer size-10' />
                            {loading && <button type="button" disabled={false} onClick={SubmitAction} className={`bg-slate-400 cursor-not-allowed text-white py-1.5 px-4 rounded-md text-xl`}>
                                <IoPaperPlaneOutline />
                            </button>}
                            {!loading && <button type="button" disabled={(content || photo.file) ? false : true} onClick={SubmitAction} className={`${(content || photo.file) ? 'bg-purple' : 'bg-slate-400 cursor-not-allowed'} text-white py-1.5 px-4 rounded-md text-xl`}>
                                <IoPaperPlaneOutline />
                            </button>}
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default ChatForm


