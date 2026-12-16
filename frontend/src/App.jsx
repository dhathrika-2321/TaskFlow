
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import DashboardHeader from './components/DashboardHeader.jsx'
import RecentTasks from './components/RecentTasks.jsx'
import Sidebar from './components/Sidebar.jsx'
import StatCard from './components/StatCard.jsx'

const API_URL = 'http://localhost:5000/api/tasks'

function App() {
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [tasks, setTasks] = useState([])
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch tasks from MongoDB
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Unable to load tasks')
        }

        const data = await response.json()
        setTasks(data.map(task => ({ ...task, id: task._id })))
        setError('')
      } catch (err) {
        setError(
          'Unable to connect to the server. Please make sure the backend is running.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  // Dashboard statistics
  const stats = useMemo(() => [
    {
      label: 'Total Tasks',
      value: tasks.length,
      icon: 'grid',
      tone: 'violet',
      change: 'Across all projects',
    },
    {
      label: 'To Do',
      value: tasks.filter(task => task.status === 'To Do').length,
      icon: 'sun',
      tone: 'amber',
      change: 'Ready to get started',
    },
    {
      label: 'In Progress',
      value: tasks.filter(task => task.status === 'In Progress').length,
      icon: 'activity',
      tone: 'blue',
      change: 'Currently underway',
    },
    {
      label: 'Completed',
      value: tasks.filter(task => task.status === 'Completed').length,
      icon: 'check',
      tone: 'green',
      change: 'Nice work so far',
    },
  ], [tasks])

  const visibleTasks = activeSection === 'Completed'
    ? tasks.filter(task => task.status === 'Completed')
    : tasks

  // Create a task
  async function handleCreateTask(task) {
    try {
      setError('')

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to create task')
      }

      setTasks(current => [{ ...data, id: data._id }, ...current])
      setActiveSection('Dashboard')
      setIsAddTaskOpen(false)
    } catch (err) {
      setError(err.message || 'Unable to create task. Please try again.')
    }
  }

  // Update a task
  async function handleEditTask(updatedTask) {
    try {
      setError('')

      const response = await fetch(`${API_URL}/${updatedTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update task')
      }

      setTasks(current =>
        current.map(task =>
          task.id === updatedTask.id
            ? { ...data, id: data._id }
            : task
        )
      )

      setEditingTask(null)
    } catch (err) {
      setError(err.message || 'Unable to update task. Please try again.')
    }
  }

  // Delete a task
  async function handleDeleteTask(taskId) {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      setError('')

      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE',
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete task')
      }

      setTasks(current =>
        current.filter(task => task.id !== taskId)
      )
    } catch (err) {
      setError(err.message || 'Unable to delete task. Please try again.')
    }
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main className="main-content">
        <DashboardHeader
          onAddTask={() => setIsAddTaskOpen(true)}
        />

        <div className="dashboard-content">

          {error && (
            <p
              role="alert"
              style={{
                color: '#dc2626',
                background: '#fee2e2',
                padding: '12px 16px',
                borderRadius: '8px',
                marginBottom: '16px',
              }}
            >
              {error}
            </p>
          )}

          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <>
              <section
                className="stats-grid"
                aria-label="Task statistics"
              >
                {stats.map(stat => (
                  <StatCard
                    key={stat.label}
                    {...stat}
                  />
                ))}
              </section>

              <RecentTasks
                tasks={visibleTasks}
                section={activeSection}
                onEdit={setEditingTask}
                onDelete={handleDeleteTask}
              />
            </>
          )}
        </div>
      </main>

      {isAddTaskOpen && (
        <AddTaskDialog
          onClose={() => setIsAddTaskOpen(false)}
          onCreate={handleCreateTask}
        />
      )}

      {editingTask && (
        <EditTaskDialog
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleEditTask}
        />
      )}
    </div>
  )
}

// Add Task Dialog
function AddTaskDialog({ onClose, onCreate }) {
  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    onCreate({
      title: formData.get('title').trim(),
      description: formData.get('description').trim(),
      dueDate: formData.get('dueDate'),
      priority: formData.get('priority'),
      status: formData.get('status'),
    })
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="task-dialog"
        role="dialog"
        aria-modal="true"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Create a task</h2>
          </div>

          <button
            type="button"
            className="icon-button dialog-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Task title
            <input
              name="title"
              placeholder="e.g. Plan the product launch"
              required
              maxLength="90"
              autoFocus
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              placeholder="Add a few details..."
              rows="3"
              maxLength="180"
            />
          </label>

          <div className="form-row">
            <label>
              Due date
              <input
                name="dueDate"
                type="date"
                required
              />
            </label>

            <label>
              Priority
              <select name="priority" defaultValue="Medium">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          </div>

          <label>
            Status
            <select name="status" defaultValue="To Do">
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>

          <div className="dialog-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="button button-primary"
            >
              Create task →
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

// Edit Task Dialog
function EditTaskDialog({ task, onClose, onSave }) {
  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    onSave({
      id: task.id,
      title: formData.get('title').trim(),
      description: formData.get('description').trim(),
      dueDate: formData.get('dueDate'),
      priority: formData.get('priority'),
      status: formData.get('status'),
    })
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="task-dialog"
        role="dialog"
        aria-modal="true"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Edit task</h2>
          </div>

          <button
            type="button"
            className="icon-button dialog-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Task title
            <input
              name="title"
              defaultValue={task.title}
              required
              maxLength="90"
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              defaultValue={task.description}
              rows="3"
              maxLength="180"
            />
          </label>

          <div className="form-row">
            <label>
              Due date
              <input
                name="dueDate"
                type="date"
                defaultValue={
                  task.dueDate
                    ? String(task.dueDate).slice(0, 10)
                    : ''
                }
                required
              />
            </label>

            <label>
              Priority
              <select
                name="priority"
                defaultValue={task.priority}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>
          </div>

          <label>
            Status
            <select
              name="status"
              defaultValue={task.status}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>

          <div className="dialog-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="button button-primary"
            >
              Save changes →
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default App
