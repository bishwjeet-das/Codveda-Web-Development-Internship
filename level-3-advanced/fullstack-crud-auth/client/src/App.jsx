import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext.jsx";
import { taskApi } from "./services/api.js";
import AuthPage from "./components/AuthPage.jsx";
import Navbar from "./components/Navbar.jsx";
import StatsBar from "./components/StatsBar.jsx";
import TaskCard from "./components/TaskCard.jsx";
import TaskModal from "./components/TaskModal.jsx";
import Toast from "./components/Toast.jsx";

const STATUS_FILTERS = [
  { key: "all", label: "All" },
  { key: "todo", label: "To Do" },
  { key: "in-progress", label: "In Progress" },
  { key: "done", label: "Completed" },
];

export default function App() {
  const { user, isAuthenticated, initializing, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    todo: 0,
    inProgress: 0,
    done: 0,
    highPriority: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = "info") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleApiError = useCallback(
    (err) => {
      if (err.status === 401) {
        logout();
        notify("Session expired. Please sign in again.", "error");
        return;
      }
      setError(err.message || "Something went wrong.");
      notify(err.message || "Request failed.", "error");
    },
    [logout, notify]
  );

  const fetchDashboard = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    setError("");
    try {
      const [listRes, statsRes] = await Promise.all([
        taskApi.list({
          status: statusFilter,
          priority: priorityFilter,
          sort: sortBy,
          search: searchQuery.trim(),
        }),
        taskApi.stats(),
      ]);
      setTasks(listRes.tasks || []);
      setStats(statsRes.stats || {});
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, statusFilter, priorityFilter, sortBy, searchQuery, handleApiError]);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    const timer = setTimeout(fetchDashboard, searchQuery ? 250 : 0);
    return () => clearTimeout(timer);
  }, [isAuthenticated, fetchDashboard, searchQuery]);

  const openCreateModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    if (editingTask) {
      await taskApi.update(editingTask._id, payload);
      notify("Task updated.", "success");
    } else {
      await taskApi.create(payload);
      notify("Task created.", "success");
    }
    await fetchDashboard();
  };

  const handleCycleStatus = async (task) => {
    try {
      await taskApi.cycleStatus(task._id);
      notify("Task status updated.", "success");
      await fetchDashboard();
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleDeleteTask = async (task) => {
    const confirmed = window.confirm(`Delete "${task.title}"?`);
    if (!confirmed) return;

    try {
      await taskApi.remove(task._id);
      notify("Task deleted.", "success");
      await fetchDashboard();
    } catch (err) {
      handleApiError(err);
    }
  };

  const handleLogout = () => {
    logout();
    setTasks([]);
    notify("Signed out successfully.", "info");
  };

  if (initializing) {
    return (
      <div className="boot-screen" role="status" aria-live="polite">
        <div className="loader-ring" />
        <p>Checking session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <AuthPage onNotify={notify} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="app-shell">
      <div className="bg-ambient" aria-hidden="true" />

      <Navbar user={user} onNewTask={openCreateModal} onLogout={handleLogout} />

      <main className="dashboard-container">
        <section className="dashboard-hero">
          <div>
            <span className="section-label">PERSONAL WORKSPACE</span>
            <h1>
              Welcome back, <span className="text-accent">{user?.name?.split(" ")[0]}</span>
            </h1>
            <p>Organize, prioritize, and track your work through a JWT-protected REST API.</p>
          </div>
        </section>

        <StatsBar stats={stats} />

        {/* Filter & Search Toolbar */}
        <section className="toolbar" aria-label="Filter and search tasks">
          <div className="status-tabs" role="group" aria-label="Filter by status">
            {STATUS_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={statusFilter === item.key ? "active" : ""}
                aria-pressed={statusFilter === item.key}
                onClick={() => setStatusFilter(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="toolbar-controls">
            <input
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              aria-label="Search tasks"
            />

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              aria-label="Filter by priority"
            >
              <option value="all">All Priorities</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort tasks"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="due-date">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </section>

        {error && (
          <div className="form-alert error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm btn-ghost" onClick={fetchDashboard}>
              Retry
            </button>
          </div>
        )}

        {loading && tasks.length === 0 ? (
          <div className="empty-state">
            <div className="loader-ring" />
            <p>Loading your tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found</h3>
            <p>
              {statusFilter !== "all" || priorityFilter !== "all" || searchQuery
                ? "Try clearing your filters or search query."
                : "Create your first task to populate your MongoDB workspace."}
            </p>
            <button type="button" className="btn btn-primary" onClick={openCreateModal}>
              + Create First Task
            </button>
          </div>
        ) : (
          <section className={`tasks-grid ${loading ? "is-updating" : ""}`} aria-label="Task list">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onCycleStatus={handleCycleStatus}
                onEdit={openEditModal}
                onDelete={handleDeleteTask}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>TaskFlow · Node.js, Express, MongoDB, React &amp; JWT Auth</p>
        <p>&copy; 2026 Bishwjeet Das · Codveda Web Development Internship (Level 3)</p>
      </footer>

      <TaskModal
        isOpen={modalOpen}
        task={editingTask}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
