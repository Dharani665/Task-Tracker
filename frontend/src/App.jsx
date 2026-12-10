import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import Toast from "./components/Toast.jsx";
import * as taskApi from "./api/taskApi.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    sort: "newest",
  });

  const showToast = (message, type = "success") => setToast({ message, type });
  const closeToast = useCallback(() => setToast(null), []);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.sort) params.sort = filters.sort;

      const res = await taskApi.fetchTasks(params);
      setTasks(res.data.data);
    } catch (err) {
      showToast("Failed to load tasks", "error");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const delay = setTimeout(loadTasks, 300); // debounce for search
    return () => clearTimeout(delay);
  }, [loadTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        await taskApi.updateTask(editingTask._id, formData);
        showToast("Task updated successfully");
        setEditingTask(null);
      } else {
        await taskApi.createTask(formData);
        showToast("Task created successfully");
      }
      loadTasks();
    } catch (err) {
      showToast(
        err.response?.data?.message || "Something went wrong. Please try again.",
        "error"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await taskApi.deleteTask(id);
      showToast("Task deleted");
      loadTasks();
    } catch (err) {
      showToast("Failed to delete task", "error");
    }
  };

  const handleToggleStatus = async (id, status) => {
    try {
      await taskApi.updateTask(id, { status });
      showToast("Status updated");
      loadTasks();
    } catch (err) {
      showToast("Failed to update status", "error");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📋 Task Tracker</h1>
        <p>Stay organized. Get things done.</p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <section className="task-section">
          <FilterBar filters={filters} onFilterChange={setFilters} />
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        </section>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
    </div>
  );
}

export default App;
