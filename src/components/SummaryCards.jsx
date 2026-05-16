function SummaryCards({ totalSpending, budget, setBudget, remaining }) {
  return (
    <section className="dashboard-cards">
      <div className="dashboard-card">
        <h2>Total Spending</h2>
        <p>{totalSpending.toLocaleString()} FCFA</p>
      </div>

      <div className="dashboard-card">
        <h2>Budget</h2>
        <input
          className="budget-input"
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
      </div>

      <div className="dashboard-card">
        <h2>Remaining</h2>
        <p>{remaining.toLocaleString()} FCFA</p>
      </div>
    </section>
  )
}

export default SummaryCards