
const navigationItems = [
  { label: 'Dashboard', icon: 'dashboard' },
  { label: 'My Tasks', icon: 'tasks' },
  { label: 'Completed', icon: 'completed' },
]

function NavigationIcon({ name }) {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    tasks: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    completed: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Sidebar({ activeSection, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" aria-label="TaskFlow home" onClick={(event) => {
        event.preventDefault()
        onNavigate('Dashboard')
      }}>
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5 9.2 17 19 7" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
        <span className="brand-name">taskflow<span>.</span></span>
      </a>

      <div className="sidebar-label">WORKSPACE</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map((item) => (
          <button
            type="button"
            className={`nav-item${activeSection === item.label ? ' active' : ''}`}
            key={item.label}
            onClick={() => onNavigate(item.label)}
            aria-current={activeSection === item.label ? 'page' : undefined}
          >
            <NavigationIcon name={item.icon} />
            <span>{item.label}</span>
            {item.label === 'My Tasks' && <span className="nav-count">08</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <div className="tip-sparkle" aria-hidden="true">✦</div>
          <p className="tip-title">Make room for focus</p>
          <p className="tip-copy">Small steps add up to big things.</p>
          <div className="tip-progress"><span /></div>
          <span className="tip-caption">Your week is looking good</span>
        </div>

        <div className="profile">
          <div className="profile-avatar">D</div>
          <div className="profile-details">
            <span className="profile-name">Moluguram Dhathrika</span>
            <span className="profile-role">Personal workspace</span>
          </div>
          <span className="profile-menu" aria-hidden="true">···</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
