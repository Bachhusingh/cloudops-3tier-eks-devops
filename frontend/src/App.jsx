import { useEffect, useState } from "react";
import { getTasks, createTask } from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      setError("");

      await createTask({
        title: title,
        description: description
      });

      setTitle("");
      setDescription("");

      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>CloudOps Task Manager</h1>

      <h2>Create New Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">Create Task</button>
      </form>

      {error && <p>{error}</p>}

      <h2>Task List</h2>

      {loading && <p>Loading tasks...</p>}

      {!loading && tasks.length === 0 && (
        <p>No tasks found.</p>
      )}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> — {task.status}
            {task.description && <p>{task.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;