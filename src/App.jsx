import { useState,useEffect } from 'react'

import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
// import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, setShowfinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)

    }
  }, [])
  

  const saveTOLS = ()=>{
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  
  const toggleFinished = ()=>{
    setShowfinished(!showfinished)

  }

  const handleEdit=(e,id)=>{
    let t = todos.filter(i=>i.id ===id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id !== id
    })
    setTodos(newTodos)
    saveTOLS()
  }
  const handleDelete=(e,id)=>{
    console.log(`the id is ${id}`)
    let index = todos.findIndex(item=>{
      return item.id === id
    }) 
    console.log(index)
    let newTodos = todos.filter(item =>{
      return item.id !== id
    })
    // newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    // console.log(newTodos)
    saveTOLS()
  }


  const handleAdd = () => {
  setTodos([...todos, { id:uuidv4(),todo, isCompleted: false }]);
  setTodo(""); // Clear input field
  console.log(todos)
  saveTOLS()
}
  const handleChange=(e)=>{
    setTodo(e.target.value)
    
  }
  const handleCheckbox = (e)=>{
    console.log(e,e.target)
    let id = e.target.name
    console.log(`The id is ${id}`)
    let index = todos.findIndex(item=>{
      return item.id === id
    }) 
    console.log(index)
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    console.log(newTodos)
    saveTOLS()
  }
  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-600 min-h-[80vh]">
        <div className="addTodo">
          <h2 className="text-lg font-bold">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className="w-80 bg-amber-50"/>
          <button onClick={handleAdd}  disabled={todo.length < 3} className="bg-violet-800 disabled:bg-violet-500 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-6">Save</button>
        </div>
        <input type="checkbox" onChange={toggleFinished} checked={showfinished} /> Show finished
        <h2 className="text-lg font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className="m5">No Todos to display</div>}
          {todos.map(item=>{

          
           return (showfinished || !item.isCompleted) &&<div key={item.id} className="todo flex w-1/4 my-3 justify-between">
            <div className="flex gap-5">
            <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} id=""/>
            <div className={item.isCompleted ? "line-through":""}>{item.todo}</div>

            </div>
            <div className="buttons flex h-full">
              <button onClick={(e)=>handleEdit(e,item.id)} className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-2">Edit</button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className="bg-violet-800 hover:bg-violet-950 p-3 py-1 text-white rounded-md mx-2">Delete</button>
            </div>
          </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
