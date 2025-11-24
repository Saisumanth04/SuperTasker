import React from 'react'
import { useState } from 'react';
export default function Form({addTask}) {
  let [task, setTask] = useState("");
  let [priority, setPriority] = useState("high");
  let [category, setCategory] = useState("general");
  let handlesubmit = (e) => {
    e.preventDefault();
    addTask({text: task, priority, category, completed:false});
    //Reset Tasks
    setTask("");
    setPriority("high");
    setCategory("general")
  }

  return (
    <div>
      <form className="task-form" onSubmit={handlesubmit}>
        <div id="inp">
            <input type="text" placeholder="Enter task here" value={task} onChange={(e) => setTask(e.target.value)}/>
            <button type="submit" >Add Task</button>
        </div>
        <h1>{task}, {priority}, {category}</h1>

        <div id="btn">
            <select value={priority}onChange={(e) => setPriority(e.target.value)}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="general">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
            </select>
        </div>
      </form>
    </div>
  )
}
