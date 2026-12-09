function TaskList({ tasks, onDeleteTask, onUpdateTask }) {
  if (tasks.length === 0) {
    return <p className="empty-message">No tasks found. Add a task!</p>
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-item" key={task._id}>
          <div className="task-details">
            <h3>{task.title}</h3>

            <p>
              Priority: {task.priority}
            </p>

            <select
              value={task.status}
              onChange={(event) =>
                onUpdateTask(task._id, { status: event.target.value })
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="task-actions">
            <button
              className="edit-btn"
              onClick={() => {
                const title = prompt('Enter updated task title:', task.title)
                if (title && title.trim()) {
                  onUpdateTask(task._id, { title: title.trim() })
                }
              }}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDeleteTask(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskList