function RecentExpenses({ expenses }) {
  const recentExpenses = expenses.slice(0, 5)

  return (
    <section className="recent-section">
      <h2>Recent transactions</h2>

      <div className="recent-list-card">
        {recentExpenses.map((expense) => {
          return (
            <div className="recent-row" key={expense.id}>
              <div className="recent-left">
                <div className="category-dot"></div>

                <div>
                  <h3>{expense.title}</h3>
                  <p>{expense.category} · {expense.date}</p>
                </div>
              </div>

              <p className="recent-amount">
                {expense.amount.toLocaleString()} FCFA
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RecentExpenses