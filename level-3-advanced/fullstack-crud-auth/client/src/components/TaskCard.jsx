const STATUS_LABELS = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Completed",
};

export default function TaskCard({ task, onCycleStatus, onEdit, onDelete }) {
  const dueDateObj = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue =
    dueDateObj && task.status !== "done" && dueDateObj.getTime() < Date.now();

  const dueFormatted = dueDateObj
    ? dueDateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <article className={`task-card ${task.status === "done" ? "is-done" : ""}`}>
      <div className="task-card-top">
        <button
          type="button"
          className={`status-pill status-${task.status}`}
          onClick={() => onCycleStatus(task)}
          title="Click to cycle status"
        >
          {STATUS_LABELS[task.status] || "To Do"}
        </button>

        <span className={`priority-badge priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span className="category-tag">{task.category || "General"}</span>
        {dueFormatted && (
          <span className={`due-tag ${isOverdue ? "overdue" : ""}`}>
            {isOverdue ? "Overdue · " : "Due "}
            {dueFormatted}
          </span>
        )}
      </div>

      <div className="task-actions">
        <button type="button" className="btn btn-sm btn-ghost" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(task)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
