import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";

interface Task {
  id: number;
  text: string;
  done: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, text: "Faire les courses", done: false },
          { id: 2, text: "Réviser React", done: false },
          { id: 3, text: "Appeler maman", done: false },
        ];
  });
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask() {
    const newId = Date.now();
    setTasks([...tasks, { id: newId, text: newTask, done: false }]);
    setNewTask("");
  }

  function handleToggleTask(id: number) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task,
    );
    setTasks(updatedTasks);
  }

  function handleDeleteTask(id: number) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-16">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Ma Todo List
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Nouvelle tâche"
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleAddTask}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Ajouter
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Toutes
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded ${filter === "active" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Actives
          </button>
          <button
            onClick={() => setFilter("done")}
            className={`px-3 py-1 rounded ${filter === "done" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Terminées
          </button>
        </div>

        <ul className="space-y-2">
          {filteredTasks.map((task) => (
            <TodoItem
              key={task.id}
              text={task.text}
              done={task.done}
              onToggle={() => handleToggleTask(task.id)}
              onDelete={() => handleDeleteTask(task.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
