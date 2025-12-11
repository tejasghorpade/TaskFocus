import { useState, useEffect } from "react";
import TaskForm from "./Components/TaskForm";
import TaskList from "./Components/TaskList";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("General");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    const newTask = {
      id: Date.now(),
      text: input,
      priority,
      category,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const clearAll = () => setTasks([]);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="container">
      <h1 className="title">TaskBuddy</h1>
      <p className="subtitle">Your friendly Task Manager</p>

      <TaskForm
        input={input}
        setInput={setInput}
        priority={priority}
        setPriority={setPriority}
        category={category}
        setCategory={setCategory}
        addTask={addTask}
      />

      <TaskList
        tasks={tasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
      />

      <p className="summary">
        {completedCount} out of {tasks.length} tasks completed
      </p>

      <button className="clear-btn" onClick={clearAll}>
        Clear All Tasks
      </button>
    </div>
  );
}
