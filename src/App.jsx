import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title, settitle] = useState('')
  const [details, setdetails] = useState('')
  const [task, settask] = useState([])


  const formHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task];

    copyTask.push({ title, details })
    settask(copyTask)


    settitle('')
    setdetails('')
  }

  const DeleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    settask(copyTask)
  }



  return (
    <div className='h-screen bg-black text-white lg:flex'>
      <form onSubmit={(e) => {
        formHandler(e)
      }} className='flex lg:w-1/2 items-start flex-col gap-4 m-10 '>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input value={title} onChange={(e) => {
          settitle(e.target.value)
        }}
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 border-2 rounded w-full outline-none font-medium' />


        <textarea value={details} onChange={(e) => {
          setdetails(e.target.value)
        }} placeholder='Write Details' className='px-5 py-2 border-2 rounded h-40 w-full outline-none font-medium' />


        <button className='bg-white text-black px-5 py-2 rounded w-full outline-none font-medium active:scale-95'>Add Note</button>

      </form>
      <div className='p-10 lg:w-1/2 lg:border-l-2'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 overflow-auto h-[90%]'>
          {task.map(function (elem, idx) {
            return <div key='idx' relative className='flex justify-between flex-col items-start h-52 w-40 rounded-xl text-black px-6 py-12 pb-7 bg-cover bg-white bg-[url(data:image/png;base64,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)]'>
              <div>
                <h3 className='leading-tight font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                DeleteNote(idx)
              }}
               className='w-full text-white bg-red-500 ml-2 text-s rounded font-bold cursor-pointer active:scale-95'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}



export default App