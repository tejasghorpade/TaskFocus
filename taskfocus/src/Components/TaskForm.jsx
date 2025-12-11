export default function TaskForm({
  input,
  setInput,
  priority,
  setPriority,
  category,
  setCategory,
  addTask,
}) {
  return (
    <div className="form">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter Task"
        className="task-input"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="dropdown"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="dropdown"
      >
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <button onClick={addTask} className="add-btn">Add</button>
    </div>
  );
}
