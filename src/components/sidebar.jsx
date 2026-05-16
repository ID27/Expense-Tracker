function Sidebar({ activePage, setActivePage, user, setUser }) {
  const pages = ["Dashboard", "Transactions", "Categories"]

  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">ExpenseFlow</h2>

      <nav className="sidebar-nav">
        {pages.map((page) => {
          return (
            <button
              key={page}
              className={activePage === page ? "nav-btn active" : "nav-btn"}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          )
        })}
      </nav>

     <div className="sidebar-account">
            <div>
                <p className="account-name">{user.username}</p>
                <p className="account-email">{user.email}</p>
            </div>

            <button className="logout-btn" onClick={() => setUser(null)}>
                Logout
            </button>
            </div>
    </aside>
  )
}

export default Sidebar