import { categories } from "../data/categories"

function ExpenseModal({
  title,
  setTitle,
  amount,
  setAmount,
  category,
  setCategory,
  expenseDate,
  setExpenseDate,
  addExpense,
  setShowExpenseForm,
}) {
  function handleSubmit(e) {
    e.preventDefault()
    addExpense()
    setShowExpenseForm(false)
  }

  return (
    <div className="modal-overlay">
      <form className="expense-modal" onSubmit={handleSubmit}>
        <div className="modal-header">
          <h2>Add Expense</h2>
          <button
            type="button"
            className="close-btn"
            onClick={() => setShowExpenseForm(false)}
          >
        
          </button>
        </div>

        <label>Expense name</label>
        <input
          type="text"
          placeholder="Ex: Lunch"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={expenseDate}
          onChange={(e) => setExpenseDate(e.target.value)}
        />

        <label>Price</label>
        <input
          type="number"
          placeholder="Ex: 3500"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button className="submit-expense-btn" type="submit">
          Save Expense
        </button>
      </form>
    </div>
  )
}

export default ExpenseModal