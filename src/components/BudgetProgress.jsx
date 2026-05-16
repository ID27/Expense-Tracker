function BudgetProgress({ totalSpending, budget, remaining }) {
  const percentage = budget > 0 ? Math.min((totalSpending / budget) * 100, 100) : 0

  return (
    <section className="budget-progress-section">
      <h2>Budget Progress</h2>

      <div className="budget-progress-card">
        <div className="budget-progress-header">
          <div>
            <p>Spent</p>
            <h3>{totalSpending.toLocaleString()} FCFA</h3>
          </div>

          <div>
            <p>Remaining</p>
            <h3>{remaining.toLocaleString()} FCFA</h3>
          </div>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <p className="budget-percent">
          {percentage.toFixed(0)}% of your budget used
        </p>
      </div>
    </section>
  )
}

export default BudgetProgress