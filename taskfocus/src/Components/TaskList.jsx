export default function TaskList({ tasks, toggleComplete, deleteTask }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className="task-item">
          <span
            className={task.completed ? "completed" : ""}
          >
            {task.text} ({task.priority}, {task.category})
          </span>

          <div className="task-actions">
            <button onClick={() => toggleComplete(task.id)} className="complete-btn">
              {task.completed ? "Undo" : "Done"}
            </button>

            <button onClick={() => deleteTask(task.id)} className="delete-btn">
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
