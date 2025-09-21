import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // load saved tasks if there were tasks saved 
  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved): [];
  });
  const [newTask, setNewTask] = useState("");

  //add new task function
  const addTask = () => {
    const text = newTask.trim();
    if (text === "") return;
    const newItem = {
      id: crypto.randomUUID(),
      text,
      done: false,
    };

    setTasks((prev)=> [...prev, newItem]);
    setNewTask("");
  }

  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks])

  // toggle task completion
  const toggleTask = (id) =>{
    setTasks((prev)=>
      prev.map((task)=>
        task.id === id ? {...task, done: !task.done} : task
      )
    );
  }

  // delete task 
  const deleteTask = (id) => {
    setTasks((prev)=>prev.filter((task)=> task.id !== id));
  }

  return (
    <div style={{maxWidth: "500px", margin:"50px auto", textAlign:"center"}}>
      <h1>✅ My To-Do App</h1>
      {/* input and functionality  */}
      <div>
        <input type="text" value={newTask} placeholder='Enter your greatest task...' onChange={(e)=> setNewTask(e.target.value)}/>
        <button onClick={addTask} style={{marginLeft: "10px"}}>Add</button>
      </div>
      {/* list of tasks  */}
      <ul style={{listStyle:"none", padding: "0", marginTop: "20px"}}>
      {tasks.map((task) => (
        <li key={task.id} style={{marginBottom: "10px", textDecoration: task.done ? "line-through" : "none"}}>
            <input type="checkbox" checked={task.done} name="" id="" onChange={()=>toggleTask(task.id)} />
            <span style={{marginLeft:"8px"}}>{task.text}</span>
            <button onClick={()=> deleteTask(task.id)} style={{marginLeft: "10px"}}>❌</button>
        </li>
      ))}
      </ul>
    </div> 
  )
}

export default App
