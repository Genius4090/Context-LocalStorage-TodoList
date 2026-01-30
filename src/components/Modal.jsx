import React, { useContext } from 'react'
import { Context } from '../context/Context'

function Modal({children,}) {
  const {openModal,setOpenModal} = useContext(Context)
  return (
  openModal && (  <div id='wrapper' onClick={(e)=> e.target.id === "wrapper" && setOpenModal(false)} className="fixed top-0 left-0 w-full h-full backdrop-blur-md">
    <div className=' flex  flex-col  items-center justify-center gap-4 absolute top-0 left-0 bottom-0 right-0 m-auto w-[600px] h-[200px] shadow-2xl rounded-xl border border-gray-300 bg-white'>{children}</div>
</div>)
  )
}

export default Modal