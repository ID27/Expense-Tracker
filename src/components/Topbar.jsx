function Topbar({
  activePage,
  selectedMonth,
  isAllTime,
  setIsAllTime,
  changeMonth,
  formatMonth,
  setShowExpenseForm,
}) {
  return (
    <header className="topbar">
      <h1>{activePage}</h1>

      <div className="topbar-actions">
        <button
          className={isAllTime ? "month-btn active-month" : "month-btn"}
          onClick={() => setIsAllTime(true)}
        >
          All Time
        </button>

        <button className="month-arrow" onClick={() => changeMonth(-1)}>
          ‹
        </button>

        <span className="month-label">
          {formatMonth(selectedMonth)}
        </span>

        <button className="month-arrow" onClick={() => changeMonth(1)}>
          ›
        </button>

        <button
          className="add-expense-btn"
          onClick={() => setShowExpenseForm(true)}
        >
          + Add Expense
        </button>
      </div>
    </header>
  )
}

export default Topbar