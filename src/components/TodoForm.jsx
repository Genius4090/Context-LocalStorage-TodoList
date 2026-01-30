import { useContext } from "react"
import { Context } from "../context/Context"

function TodoForm() {
  const {EdithandleSubmit} = useContext(Context)

  
  return (
    <form onSubmit={EdithandleSubmit} className="flex w-full justify-center gap-4 mt-4 mb-4">
    <input name="inp" type="text" placeholder="add item..." className="w-[50%] outline-none border-2 border-purple-500 rounded placeholder:text-gray-400 px-2"/>
    <button  className="cursor-pointer px-6 py-1.5 rounded bg-purple-500 text-white ">Add</button>
  </form>
  )
}

export default TodoForm