import { useEffect, useState } from "react";

const API = "http://127.0.0.1:8000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = () => {
    fetch(`${API}/tasks`)
      .then((response) => response.json())
      .then((data) => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (!title.trim()) return;

    fetch(`${API}/tasks?title=${encodeURIComponent(title)}`, {
      method: "POST",
    })
      .then((response) => response.json())
      .then(() => {
        setTitle("");
        fetchTasks();
      });
  };

  const toggleTask = (task) => {
    fetch(`${API}/tasks/${task.id}?completed=${!task.completed}`, {
      method: "PUT",
    })
      .then((response) => response.json())
      .then(() => fetchTasks());
  };

  const deleteTask = (id) => {
    fetch(`${API}/tasks/${id}`, {
      method: "DELETE",
    })
      .then((response) => response.json())
      .then(() => fetchTasks());
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Task Manager
        </h1>

        {/* Add Task */}
        <div className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="Enter a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
            className="flex-1 bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none"
          />

          <button
            onClick={addTask}
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Add
          </button>
        </div>

        {/* Tasks */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-4 rounded-lg shadow flex items-center justify-between"
            >
              <div>
                <p
                  className={
                    task.completed
                      ? "line-through text-gray-400"
                      : ""
                  }
                >
                  {task.title}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleTask(task)}
                  className="px-3 py-2 rounded bg-gray-200"
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="px-3 py-2 rounded bg-red-500 text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;