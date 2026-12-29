export default function Navbar({ user, onNewTask, onLogout }) {
  const initials = (user?.name || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand-logo">
          TASKFLOW<span>.</span>
        </div>

        <div className="header-actions">
          <button type="button" className="btn btn-primary" onClick={onNewTask}>
            + New Task
          </button>

          <div className="user-pill" title={user?.email || ""}>
            <span className="avatar" aria-hidden="true">
              {initials}
            </span>
            <span className="user-name">{user?.name}</span>
          </div>

          <button type="button" className="btn btn-ghost" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
