function TaskForm({ onAddTask }) {
  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const title = formData.get('title').trim()
    const priority = formData.get('priority')

    if (!title) return

    onAddTask(title, priority)
    event.currentTarget.reset()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        name="title"
        type="text"
        placeholder="Enter a new task..."
        required
      />

      <select name="priority" defaultValue="Medium">
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>

      <button type="submit">Add Task</button>
    </form>
  )
}

export default TaskForm