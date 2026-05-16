function Transactions({
  expenses,
  categories,
  filterCategory,
  setFilterCategory,
  setShowExpenseForm,
}) {
  const filteredTransactions = expenses.filter((expense) => {
    if (filterCategory === "All") {
      return true
    }

    return expense.category === filterCategory
  })

  return (
    <div>

      <div className="category-pills">
        <button
          className={filterCategory === "All" ? "pill active-pill" : "pill"}
          onClick={() => setFilterCategory("All")}
        >
          All
        </button>

        {categories.map((cat) => {
          return (
            <button
              key={cat}
              className={filterCategory === cat ? "pill active-pill" : "pill"}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          )
        })}
      </div>

      <div className="transaction-list">
        {filteredTransactions.map((expense) => {
          return (
            <div className="transaction-row" key={expense.id}>
              <div>
                <h3>{expense.title}</h3>
                <p>{expense.category} · {expense.date}</p>
              </div>

              <p className="transaction-amount">
                {expense.amount.toLocaleString()} FCFA
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Transactions