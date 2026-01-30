import { useContext } from "react"
import { Context } from "../context/Context"

function EditForm({}) {   
  const {setOpenModal,handleSubmit} = useContext(Context)
  return (
    <form onSubmit={handleSubmit} className=" flex flex-col items-center gap-3">
    <h2 className="text-xl">You want to edit item?</h2>
   <div className="flex gap-2">
   <input name="inpVal" type="text" className="border border-gray-400 py-0.5 outline-none rounded px-2"/>
   <button className="px-4 py-1 rounded bg-yellow-200 text-yellow-600 ">Edit</button>
   <button onClick={()=> setOpenModal(false)} className="cursor-pointer absolute top-2 right-2 px-4 py-1 rounded bg-red-200 text-red-600 ">x</button>
   </div>
    </form>
  )
}

export default EditForm