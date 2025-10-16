import { useState } from "react";
import "./App.css";
import { Todo } from "./components/Todo";

function App() {
  const [task, setTask] = useState(()=>{
    const newTask = localStorage.getItem("reactTodo")
    if(!newTask) return []
    return JSON.parse(newTask)
  });

  return (
    <>
      <Todo task={task} setTask={setTask} />
    </>
  );
}

export default App;
