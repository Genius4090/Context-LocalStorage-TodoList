import { useContext } from "react"
import { Context } from "../context/Context"



function TodoItem({item}) {
  const {handleToggleCheck,setOpenModal,setEditingTodoId,handleDelete} = useContext(Context)







  return (
  <li className="list-none flex items-center justify-between gap-20 my-4 bg-pink-100 min-w-140  px-6 py-2 rounded-md">
  <div className="flex items-center justify-center gap-2">
  <input onChange={()=> handleToggleCheck(item.id)} type="checkbox" checked={item.isChecked} className="cursor-pointer"/>
  <p>{item.title}</p>
  </div>
        <div className="flex gap-4">
        <button onClick={()=> {
          setOpenModal(true)
          setEditingTodoId(item.id)
        }} className="px-4 py-1 rounded bg-yellow-200 text-yellow-600  cursor-pointer">Edit</button>
        <button onClick={()=> handleDelete(item.id)} className="px-4 py-1 rounded bg-red-200 text-red-600 cursor-pointer">Delete</button>
        </div>
    </li>
  )
}

export default TodoItem