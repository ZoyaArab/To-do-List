import React,{useState} from 'react'
import { v4 as uuidv4 } from 'uuid';

const TodoList = () => {
     let [todolist,setTodoList]=useState([{task:'Sleep',isDone:false,id:uuidv4()}]);
     let [text,setText]=useState("");

     const handleAddTask=()=>{
        if(text.trim()!==""){
            const newTask={
              task:text,
              isDone:false,
              id:uuidv4()
            };
            setTodoList([...todolist,newTask]);
            setText("");
        }
        else{
          alert('Empty task set')
        }
     }

     const handleChange=(event)=>{
        setText(event.target.value);
     }

     const handleTaskCompleted=(id)=>{
        const updatedtodolist = todolist.map((obj)=>
            obj.id===id ? {...obj, isDone:true} : obj
        );
        setTodoList(updatedtodolist);
     }

     const handleDeleteTask=(id)=>{
        const updatedtodolist = todolist.filter((obj)=> obj.id!==id);
        setTodoList(updatedtodolist);
     }

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card shadow-lg p-4" style={{width: "450px", borderRadius: "15px"}}>
        <h2 className="text-center mb-4 text-gradient fw-bold" style={{color:"#0d6efd"}}>
          🌸 Zoya's To-Do List 🌸
        </h2>
        
        <div className="input-group mb-4">
          <input 
            value={text} 
            onChange={handleChange} 
            type="text" 
            className="form-control rounded-start" 
            placeholder="Add a new task..." 
          />
          <button className="btn btn-success px-4 rounded-end" onClick={handleAddTask}>Add</button>
        </div>

        <ul className="list-unstyled">
        {
            todolist.map((obj)=>(
                  <li 
                    key={obj.id} 
                    className="d-flex justify-content-between align-items-center bg-light p-2 mb-2 rounded shadow-sm"
                  >
                    <span 
                      className={`fw-semibold ${obj.isDone ? "text-decoration-line-through text-muted" : "text-dark"}`}
                    >
                      {obj.task}
                    </span>
                    <span>
                      <button 
                        onClick={()=>handleDeleteTask(obj.id)} 
                        className="btn btn-sm btn-outline-danger me-2"
                      >
                        ❌
                      </button>
                      <button 
                        onClick={()=>handleTaskCompleted(obj.id)} 
                        className={`btn btn-sm ${obj.isDone ? "btn-success" : "btn-outline-dark"}`}
                        disabled={obj.isDone}
                      >
                        {obj.isDone ? "✔" : "Complete"}
                      </button>
                    </span>
                  </li>
            ))
        }
        </ul>
      </div>
    </div>
  )
}
export default TodoList
