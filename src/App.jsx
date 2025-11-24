import { useState, useEffect } from 'react'
import List from './Components/List.jsx'
import Progresstracker from './Components/Progresstracker.jsx'
import Form from './Components/Form.jsx'
import './Styles.css'

export default function App() {
  const[tasks, setTasks] = useState([]);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });
  const addTask = (task) =>{
    setTasks([...tasks,task]);
  }
  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }
  const deleteTask = (index) =>{
    setTasks(tasks.filter((_, i) => i != index ))
  }

  const clearTasks = () => {
    setTasks([]);
  }
  
  return (
    <div>
      <header>
          <h1><b>SuperTasker</b></h1>
          <p><i>U better keep up with me</i></p>
      </header>
      <Form addTask = {addTask}/>
      <List tasks={tasks} updateTask = {updateTask} deleteTask = {deleteTask}/>
      <Progresstracker tasks={tasks} />
      {tasks.length>0 && (<button className='clear-btn' onClick={clearTasks}>Clear All Tasks</button>)}
    </div>
  )
}
