
function TaskRow({ task, onEdit, onDelete }) {
  const dateValue = task.dueDate
    ? String(task.dueDate).slice(0, 10)
    : ''

  const dueDate = dateValue ? new Date(`${dateValue}T00:00:00`) : null

  const formattedDate = dueDate && !Number.isNaN(dueDate.getTime())
    ? new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
      }).format(dueDate)
    : 'No date'

  return (
    <article className="task-row">
      <div className="task-main">
        <span
          className={`task-checkbox${task.status === 'Completed' ? ' checked' : ''}`}
          aria-hidden="true"
        >
          {task.status === 'Completed' ? '✓' : ''}
        </span>

        <div className="task-copy">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      </div>

      <div className="task-due" data-label="Due date">
        <span className="calendar-icon" aria-hidden="true">▦</span>
        {formattedDate}
      </div>

      <div className="task-priority" data-label="Priority">
        <span className={`priority-dot ${task.priority.toLowerCase()}`} />
        {task.priority}
      </div>

      <div className="task-status" data-label="Status">
        <span className={`status-pill ${task.status.toLowerCase().replaceAll(' ', '-')}`}>
          <span className="status-dot" />
          {task.status}
        </span>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="task-action-button"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          type="button"
          className="task-action-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  )
}

export default TaskRow
