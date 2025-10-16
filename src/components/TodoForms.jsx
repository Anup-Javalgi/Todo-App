import { useState } from "react";

export const TodoForms = ({ task, setTask }) => {
  const [input, setInput] = useState({
    id: "",
    content: "",
    checked: false,
  });

  // if initial value is not provided then input field will thoreo error (controlable, uncontrolable)
  // This warning means that your input started as uncontrolled (value={undefined} or missing value) but later became controlled (value got defined, e.g., from state). React doesn’t allow switching mid-way.

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const { id, content, checked } = input;
    if (
      task.some((t)=>t.content === content) ||
      content.length === 0 ||
      !/^[A-Za-z][A-Za-z\s]*$/.test(content)
    ) {
      setInput({ id: "", content: "", checked: false });
    } else {
      setTask((prevTask) => {
        const newTasks = [{ id: id, content: content, checked: checked },
        ...prevTask,]
          localStorage.setItem("reactTodo", JSON.stringify(newTasks))
        return newTasks;
    });
      setInput({ id: "", content: "", checked: false });
      
    }
  };

  return (
    <>
      <section className="form">
        <form onSubmit={handleFormSubmit}>
          <div>
            <input
              type="text"
              className="todo-input"
              autoComplete="off"
              value={input.content}
              onChange={(event) =>
                setInput({
                  id: event.target.value,
                  content: event.target.value.toLowerCase(),
                  checked: false,
                })
              }
            />
          </div>
          <div>
            <button type="submit" onClick={handleFormSubmit}>
              Add Task
            </button>
          </div>
        </form>
      </section>
    </>
  );
};
