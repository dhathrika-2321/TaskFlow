
import TaskRow from './TaskRow.jsx'

function RecentTasks({ tasks, section, onEdit, onDelete }) {
  const title = section === 'Completed'
    ? 'Completed tasks'
    : section === 'My Tasks'
      ? 'My tasks'
      : 'Recent tasks'

  const subtitle = section === 'Completed'
    ? 'A look at everything you have finished.'
    : 'Keep track of what’s moving and what’s next.'

  return (
    <section className="tasks-panel" aria-labelledby="tasks-heading">
      <div className="tasks-panel-header">
        <div>
          <h2 id="tasks-heading">{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button type="button" className="filter-button" aria-label="Task list options">
          •••
        </button>
      </div>

      {tasks.length > 0 ? (
        <div className="task-list">
          <div className="task-list-labels" aria-hidden="true">
            <span>TASK</span>
            <span>DUE DATE</span>
            <span>PRIORITY</span>
            <span>STATUS</span>
          </div>

          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-check" aria-hidden="true">✓</div>
          <h3>Nothing here just yet</h3>
          <p>Tasks you complete will show up here.</p>
        </div>
      )}
    </section>
  )
}

export default RecentTasks
