function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "No due date";

  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge badge-${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta">
        <span>📅 {formattedDate}</span>
        <span className="priority-tag">{task.priority} priority</span>
      </div>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onToggleStatus(task._id, e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <button className="btn btn-small btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-small btn-delete" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
