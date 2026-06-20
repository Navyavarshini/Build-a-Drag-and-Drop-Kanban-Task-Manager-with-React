import { useEffect, useState } from "react";
import KanbanBoard from "./components/KanbanBoard";
import TaskForm from "./components/TaskForm";
import { DndContext } from "@dnd-kit/core";
const STORAGE_KEY = "kanban-tasks";
function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    return JSON.parse(saved);
  }

  return {
    todo: [],
    "in-progress": [],
    done: [],
  };
});
useEffect(() => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(tasks)
  );
}, [tasks]);
  const handleCreateTask = (taskData) => {
  if (editingTask) {
  setTasks((prev) => ({
    todo: prev.todo.map((task) =>
      task.id === editingTask.id
        ? { ...task, ...taskData }
        : task
    ),

    "in-progress": prev["in-progress"].map((task) =>
      task.id === editingTask.id
        ? { ...task, ...taskData }
        : task
    ),

    done: prev.done.map((task) =>
      task.id === editingTask.id
        ? { ...task, ...taskData }
        : task
    ),
  }));

  setEditingTask(null);
  return;
}

  const newTask = {
    id: Date.now().toString(),
    title: taskData.title,
    description: taskData.description,
    priority: taskData.priority,
    dueDate: taskData.dueDate,
  };

  setTasks((prev) => ({
    ...prev,
    todo: [...prev.todo, newTask],
  }));
};

  const handleDeleteTask = (taskId) => {
  setTasks((prev) => ({
    todo: prev.todo.filter(
      (task) => task.id !== taskId
    ),

    "in-progress": prev["in-progress"].filter(
      (task) => task.id !== taskId
    ),

    done: prev.done.filter(
      (task) => task.id !== taskId
    ),
  }));
};
const handleEditTask = (task) => {
  setEditingTask(task);
  setShowForm(true);
};
const handleDragEnd = (event) => {
  const { active, over } = event;

  if (!over) return;

  const taskId = active.id;
  const destination = over.id;

  const destinationMap = {
    "column-todo": "todo",
    "column-in-progress": "in-progress",
    "column-done": "done",
  };

  const destinationColumn =
    destinationMap[destination];

  if (!destinationColumn) return;

  let movedTask = null;

  const newTasks = {
    todo: tasks.todo.filter((task) => {
      if (task.id === taskId) {
        movedTask = task;
        return false;
      }
      return true;
    }),

    "in-progress": tasks["in-progress"].filter(
      (task) => {
        if (task.id === taskId) {
          movedTask = task;
          return false;
        }
        return true;
      }
    ),

    done: tasks.done.filter((task) => {
      if (task.id === taskId) {
        movedTask = task;
        return false;
      }
      return true;
    }),
  };

  if (!movedTask) return;

  newTasks[destinationColumn].push(movedTask);

  setTasks(newTasks);
};
const matchesTask = (task) => {
  const matchesPriority =
    priorityFilter === "all" ||
    task.priority === priorityFilter;

  const matchesSearch =
    task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    task.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  return matchesPriority && matchesSearch;
};

const filteredTasks = {
  todo: tasks.todo.filter(matchesTask),

  "in-progress":
    tasks["in-progress"].filter(matchesTask),

  done: tasks.done.filter(matchesTask),
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-4 sm:p-6 md:p-8">

      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-8 text-slate-800 tracking-tight">
        Kanban Task Manager
      </h1>

      <div className="flex justify-center mb-6">
        <button
          data-testid="add-task-button"
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 py-3 rounded-xl shadow-lg font-semibold">
          Add Task
        </button>
      </div>
      <div className="flex justify-center mb-4">
  <input
    data-testid="search-input"
    type="text"
    placeholder="Search tasks..."
    value={searchTerm}
    onChange={(e) =>
      setSearchTerm(e.target.value)
    }
    className="w-full max-w-md border border-slate-300 bg-white px-4 py-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
  />
</div>
      <div className="flex justify-center mb-6">
  <select
    data-testid="priority-filter"
    value={priorityFilter}
    onChange={(e) =>
      setPriorityFilter(e.target.value)
    }
    className="border border-slate-300 bg-white px-4 py-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
  >
    <option value="all">All Priorities</option>
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
  </select>
</div>
     <DndContext onDragEnd={handleDragEnd}>
  <KanbanBoard
    tasks={filteredTasks}
    onDelete={handleDeleteTask}
    onEdit={handleEditTask}
  />
</DndContext>
      {showForm && (
        <TaskForm
  onSubmit={handleCreateTask}
  onClose={() => {
    setShowForm(false);
    setEditingTask(null);
  }}
  initialData={editingTask}
/>
      )}

    </div>
  );
}

export default App;