import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, loading, onEdit, onDelete, onToggleStatus }) {
  if (loading) return <p className="info-text">Loading tasks...</p>;
  if (!tasks.length) return <p className="info-text">No tasks found. Add one above!</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}

export default TaskList;
