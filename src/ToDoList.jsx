import { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState(["Code", "Project"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function addItem() {
    setTasks([...tasks, newTask]);
    setNewTask("");
  }

  function deleteItem(index) {
    setTasks(tasks.filter((element, i) => i !== index));
  }
  function moveTaskUp(index) {
    if (index > 0) {
      const updatedTask = [...tasks];

      [updatedTask[index], updatedTask[index - 1]] = [
        updatedTask[index - 1],
        updatedTask[index],
      ];
      setTasks(updatedTask);
    }
  }
  function moveTaskDown(index) {
    if (index < tasks.length - 1) {
      const updatedTask = [...tasks];

      [updatedTask[index], updatedTask[index + 1]] = [
        updatedTask[index + 1],
        updatedTask[index],
      ];
      setTasks(updatedTask);
    }
  }

  return (
    <div className="main">
      <h1>ToDoList</h1>
      <div>
        <input
          type="text"
          value={newTask}
          placeholder="Enter a task..."
          onChange={handleInputChange}
        />
        <button onClick={addItem}>Add</button>
      </div>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            {" "}
            <span className="text">{task} </span>{" "}
            <button className="delete" onClick={() => deleteItem(index)}>
              Delete
            </button>
            <button className="up" onClick={() => moveTaskUp(index)}>
              ↑
            </button>
            <button className="down" onClick={() => moveTaskDown(index)}>
              ↓
            </button>{" "}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
