import { useState } from "react";
import { IoIosCheckmark } from "react-icons/io";
import { MdDelete } from "react-icons/md";

export const Display = ({task, currTask, setTask}) => {
  
    // Handle Checkes
    const [check, setCheck] = useState(false)
    const handleCheck = () => {
        currTask.checked= !currTask.checked
        setCheck(currTask.checked)
        console.log(task)
    }
  
  
    // Delete Todo item
  const handleDelete = (val) => {
    const new_task = task.filter((currtask) => {
      return currtask.content !== val.content;
    });
    setTask(new_task);
  };

  return (
    <>
      <li className="todo-item">
        <span style={{textDecoration: check ?'line-through':"none"}}>{currTask.content}</span>
        <button className="check-btn" style={{backgroundColor: check && 'gray'}} onClick={handleCheck}>
          <IoIosCheckmark />
        </button>
        <button className="delete-btn">
          <MdDelete onClick={() => handleDelete(currTask)} />
        </button>
      </li>
    </>
  );
};
