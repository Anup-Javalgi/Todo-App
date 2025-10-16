import { Welcome } from "./Welcome";
import { TodoForms } from "./TodoForms";
import { Display } from "./DisplayTask";
import { Header } from "./Header";
import { DateTime } from "./DateTime";

export const Todo = ({ task, setTask }) => {
  return (
    <section className="todo-container">
      <header>
        <Header />
        <DateTime />
      </header>

      <TodoForms task={task} setTask={setTask} />

      <section className="myOrdList">
        <ul>
          {task.map((currTask, index) => {
            return (
              <Display
                setTask={setTask}
                task={task}
                currTask={currTask}
                key={index}
              />
            );
          })}
        </ul>
      </section>

      <section>
        {task.length > 0 && (
          <button className="clear-btn" onClick={() => setTask([])}>
            Clear ALL
          </button>
        )}
      </section>

      {task.length <= 0 && <Welcome />}
    </section>
  );
};
