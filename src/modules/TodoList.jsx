import { useContext, useState } from "react"
import TodoItem from "../components/TodoItem"
import TodoForm from "../components/TodoForm"
import Modal from "../components/Modal"
import EditForm from "../components/EditForm"
import { Context } from "../context/Context"



const TodoList = () => {
   

  const {todos} = useContext(Context)
   
    
  return (
    <>
    <section className="bg-pink-300 h-screen flex  items-center justify-center">
    <div className="container flex justify-center ">
    <div className="bg-white rounded-xl px-20 min-h-200 min-w-200 flex flex-col items-center py-4">
      <h2 className="font-semibold text-3xl">TodoList</h2>
       <TodoForm />
       {todos.length > 0 ? (
        todos.map(item=> <TodoItem key={item.title} item={item}/>)
       ) : ( <p className="text-gray-500 ">no texts yet..</p>)}
      </div>
    </div>
    </section>
    <Modal>
   <EditForm />
    </Modal>
    </>
  )
}

export default TodoList