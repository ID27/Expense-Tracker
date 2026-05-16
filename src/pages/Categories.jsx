function Categories({ expenses, categories }) {
  let totalSpending = 0

  expenses.forEach((expense) => {
    totalSpending += expense.amount
  })

  const categoryData = categories.map((category) => {
    let total = 0
    let count = 0

    expenses.forEach((expense) => {
      if (expense.category === category) {
        total += expense.amount
        count++
      }
    })

    const percentage =
      totalSpending > 0 ? (total / totalSpending) * 100 : 0

    return {
      name: category,
      total,
      count,
      percentage,
    }
  })

  return (
    <div>

      <div className="category-list">
        {categoryData.map((cat) => {
          return (
            <div className="category-card" key={cat.name}>
              <div className="category-card-top">
                <div>
                  <h2>{cat.name}</h2>
                  <p>{cat.count} transaction{cat.count > 1 ? "s" : ""}</p>
                </div>

                <div className="category-right">
                  <h3>{cat.total.toLocaleString()} FCFA</h3>
                  <p>{cat.percentage.toFixed(1)}%</p>
                </div>
              </div>

              <div className="category-progress">
                <div
                  className="category-progress-fill"
                  style={{ width: `${cat.percentage}%` }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Categories