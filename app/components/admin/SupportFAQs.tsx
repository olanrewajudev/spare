import { Pags } from '~/utils/functions';
import ModalLayout from '~/utils/ModalLayout'
import React, { useState } from 'react'
import { IoArrowBack, IoArrowForward } from 'react-icons/io5'
import Imaged from '~/utils/Imaged';

const SupportFAQs = () => {

  const Faqstable = [
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'pending',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
    {
      question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.?",
      status: 'Done',
      date: '03 Jan 2024'
    },
  ]

  const [screen, setScreen] = useState(1)
  const closeview = () => {
    setScreen(1)
  }

  return (
    <div className={` -full rounded-xl py-4 my-10 border`}>
      {screen === 1 && <>
        <div className="flex items-center justify-between w-full px-4">
          <div className="flex items-center gap-3 w-full ">
            <div className="text-[1.4rem]">FAQs</div>
            <div className="p-2 bg-[#f9f5ff] text-[.7rem] rounded-full text-[#6941C6]">100 FAQs
            </div>
          </div>
          <div className="w-[10%] text-right flex items-center justify-end ">
            <button className=''>See all</button>
          </div>
        </div>

        <div className=" mt-5 relative overflow-x-auto w-full shadow-none sm:rounded-lg">
          <table className="w-full  text-md text-left rtl:text-right text-gray-500 ">
            <thead className="text-sm  w-full text-gray-600  capitalize bg-white  ">
              <tr className='w-full border'>
                <th scope="col" className="px-6 w-[70%] py-3 ">
                  <div className="flex items-center gap-3">
                    <Imaged src={`/admin/checkbox.svg`} className="size-8" />
                    <div className="checkbox-all-search font-light " >Question</div>
                  </div>

                </th>
                <th scope="col" className="px-6  py-3">
                  <div className="">Status</div>
                </th>
                <th scope="col" className="px-6  py-3">
                  Date
                </th>

              </tr>
            </thead>
            <tbody>
              {Faqstable.map((item: any, i: any) => {
                const isEven = i % 2 === 0;
                return (
                  <tr onClick={() => setScreen(2)} key={i} className={`${isEven ? 'bg-gray-50' : 'bg-white'} border-b cursor-pointer `}>
                    <td className="px-6 py-4 ">
                      <div className="flex items-center gap-3 w-full">
                        <Imaged src={`/admin/checkbox.svg`} className="size-8" />

                        <div className=" text-sm">
                          <div className="">{item.question}</div>

                        </div>

                      </div>
                    </td>
                    <td className="px-6 py-4 flex items-center justify-start">
                      <div className={`${item.status === 'pending' ? 'bg-[#fffaeb] text-[#FB6514]' : 'bg-[#ecfdf3] text-[#027A48]'} flex items-center gap-2 px-3 py-1 rounded-full text-[.7rem] text-center`}>
                        <div className={`w-2 h-2 rounded-full ${item.status === 'pending' ? 'bg-[#FEB273] ' : 'bg-[#12B76A] '}`}></div>
                        {item.status}
                      </div>

                    </td>
                    <td className="text-center py-4 text-sm ">
                      {item.date}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-[.7rem] text-[#866686]">view more</div>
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
      </>}

      {screen === 2 && <ModalLayout closeview={closeview}>
          <div className="bg-white inset-0  p-4 rounded-lg shadow-lg  w-[32rem]  mx-auto">
            <div className="flex items-start gap-4 flex-col">
              <Imaged onClick={closeview} src={`/admin/question.svg`} className="cursor-pointer size-8" />
              <div className="gap-1 flex items-start flex-col">
                <div className="">FAQ Query</div>
                <div className="text-xs">Category: Spare parts : Date: 03 Jan 2024</div>
              </div>
              <div className="gap-1 flex items-start flex-col">
                <div className="text-[.8rem] mechcol">Question</div>
                <div className="text-xs">Lorem ipsum dictum mictum partum?</div>
              </div>
              <div className="gap-1 flex items-start flex-col w-full">
                <div className="text-[.8rem] mechcol">Answer</div>
                <div className="w-full">
                  <textarea name="" id="" cols={30} rows={4} className='border resize-none outline-none w-full p-2 rounded-md text-[.7rem]' placeholder='Your new project has been created. Invite colleagues to collaborate on this project.'></textarea>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-1 bg-[#B42318]"></div>
                <button className="text-[#B42318] text-[.8rem] ">Delete FAQ Entry</button>
              </div>
              <div className="flex items-center gap-3 w-full">
                <div onClick={closeview} className="w-1/2  border  px-2 text-[.8rem] text-center py-2 rounded-xl cursor-pointer ">Cancel</div>
                <div onClick={closeview} className="w-1/2 bg-[#7F56D9] text-white px-2 text-[.8rem] text-center py-2 rounded-xl cursor-pointer ">Edit FAQ Answer</div>
              </div>
            </div>

        </div>
      </ModalLayout>}
    </div>
  )
}

export default SupportFAQs