import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // 📌 Get Todos From Backend When Page Loads
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/get");
      setTodos(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 📌 Add Todo to Backend
  const addTask = async () => {
    if (!task.trim()) return;

    try {
      const res = await axios.post("http://localhost:5000/add", {
        todo: task,
      });

      setTodos([...todos, res.data.data]);
      setTask("");
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  // 📌 Delete Todo from Backend
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      setTodos(todos.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="wrapper">
      <div className="todo-box">
        <h2 className="heading">Todo Manager</h2>

        <div className="input-area">
          <input
            type="text"
            placeholder="Add new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="add-btn" onClick={addTask}>+</button>
        </div>

        <ul className="todo-items">
          {todos.map((item) => (
            <li className="todo-card" key={item._id}>
              <span>{item.todo}</span>
              <button className="del-btn" onClick={() => deleteTask(item._id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
