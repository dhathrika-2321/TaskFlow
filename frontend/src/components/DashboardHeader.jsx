function DashboardHeader({ onAddTask }) {
  return (
    <header className="dashboard-header">
      <div className="welcome-copy">
        <p className="eyebrow">TUESDAY, DECEMBER 15</p>
        <h1>Good morning, Alex <span aria-hidden="true">✳</span></h1>
        <p className="welcome-subtitle">Here’s your overview for today. Let’s make it count.</p>
      </div>
      <div className="header-actions">
        <button type="button" className="header-avatar" aria-label="Alex Morgan profile">AM</button>
        <button type="button" className="button button-primary add-task-button" onClick={onAddTask}>
          <span className="plus-icon" aria-hidden="true">+</span>
          Add Task
        </button>
      </div>
    </header>
  )
}

export default DashboardHeader
