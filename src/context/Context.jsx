import { createContext, useState } from "react";

const Context = createContext()


const TodoContext = ({children}) => {
    const [openModal,setOpenModal] = useState(false)
    const [editingTodoId, setEditingTodoId] = useState(null)

    const [todos,setTodos] = useState(()=>{
        const storedData = localStorage.getItem("todos")
        return storedData ? JSON.parse(storedData) : []
    })


//    storing data at localStorage 


localStorage.setItem("todos",JSON.stringify(todos))


// form submit 

    function handleSubmit(e){
        e.preventDefault()
        const findItem = todos.find(item => item.id == editingTodoId)
        findItem.title = e.target.inpVal.value
        setTodos(todos)
        setOpenModal(false)
        }

// create 

     function createTodo(value){
        const newData = {
            id: todos.length + 1,
            title:value,
            isChecked: false
           }
           setTodos([...todos,newData])
     }



     //   handleDelete 
function handleDelete(id){
    const findItem = todos.findIndex(item => item.id == id)
   todos.splice(findItem,1)
   setTodos([...todos])
   }

//    input checked //
   
   function handleToggleCheck(id){
    const findItem = todos.find(item => item.id == id)
    findItem.isChecked = !findItem.isChecked
    setTodos([...todos])
  }


//   edit form 

function EdithandleSubmit(e){
    e.preventDefault()
     createTodo(e.target.inp.value)
   }

return (
    <Context.Provider value={{todos,setTodos,openModal,setOpenModal,editingTodoId,setEditingTodoId,handleSubmit,createTodo,handleDelete,EdithandleSubmit,handleToggleCheck}}>{children}</Context.Provider>
)
}


export {Context,TodoContext}