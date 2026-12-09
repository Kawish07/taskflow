import { useEffect, useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

const API_URL = 'http://localhost:5001/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch tasks from backend when app loads
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) throw new Error('Could not load tasks')

        const data = await response.json()
        setTasks(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Add task
  async function addTask(title, priority) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, priority }),
      })

      if (!response.ok) throw new Error('Could not add task')

      const newTask = await response.json()
      setTasks((previous) => [newTask, ...previous])
      setError('')
    } catch (error) {
      setError(error.message)
    }
  }

  // Update task
  async function updateTask(id, updates) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })

      if (!response.ok) throw new Error('Could not update task')

      const updatedTask = await response.json()

      setTasks((previous) =>
        previous.map((task) =>
          task._id === id ? updatedTask : task
        )
      )

      setError('')
    } catch (error) {
      setError(error.message)
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Could not delete task')

      setTasks((previous) =>
        previous.filter((task) => task._id !== id)
      )

      setError('')
    } catch (error) {
      setError(error.message)
    }
  }

  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="navbar">
        <h2>TaskFlow</h2>
        <span>Manage your work</span>
      </header>

      <main className="dashboard">
        <h1>My Tasks</h1>
        <p>Organize your work and stay productive.</p>

        <section className="task-summary">
          <div className="summary-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="summary-card">
            <h3>{inProgress}</h3>
            <p>In Progress</p>
          </div>

          <div className="summary-card">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </section>

        <TaskForm onAddTask={addTask} />

        <input
          className="search-input"
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onDeleteTask={deleteTask}
            onUpdateTask={updateTask}
          />
        )}
      </main>
    </div>
  )
}

export default App