import { useEffect, useState } from "react"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import { categories } from "./data/categories"
import Topbar from "./components/Topbar"
import ExpenseModal from "./components/ExpenseModal"
import Transactions from "./pages/Transactions"
import Categories from "./pages/Categories"
import Landing from "./pages/Landing"


function App() {
  const [activePage, setActivePage] = useState("Dashboard")

  const [expenses, setExpenses] = useState(() => {
  const savedExpenses = localStorage.getItem("expenses")

  if (savedExpenses) {
    return JSON.parse(savedExpenses)
  }

  return [
    { id: 1, title: "Lunch", amount: 3500, category: "Food", date: "2026-05-01" },
    { id: 2, title: "Transport", amount: 1200, category: "Transport", date: "2026-05-02" },
    { id: 3, title: "Internet", amount: 5000, category: "Internet", date: "2026-05-04" },
  ]
})

  const [budget, setBudget] = useState(() => {
  const savedBudget = localStorage.getItem("budget")

  if (savedBudget) {
    return Number(savedBudget)
  }

  return 75000
})

  const [selectedMonth, setSelectedMonth] = useState("2026-05")
  const [isAllTime, setIsAllTime] = useState(false)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [expenseDate, setExpenseDate] = useState("2026-05-16")
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState(categories[0])
  const [filterCategory, setFilterCategory] = useState("All")
  const [user, setUser] = useState(null)
  const isLoggedIn = user !== null


const dashboardExpenses = isAllTime
  ? expenses
  : expenses.filter((expense) => {
      return expense.date.slice(0, 7) === selectedMonth
    })

  let totalSpending = 0

dashboardExpenses.forEach((expense) => {
  totalSpending += expense.amount
})

  const remaining = budget - totalSpending
  function addExpense() {
  if (title === "" || amount === "" || Number(amount) <= 0) {
    alert("Please enter a title and an amount greater than 0")
    return
  }

  const newExpense = {
    id: Date.now(),
    title: title,
    amount: Number(amount),
    category: category,
    date: expenseDate,
  }

  setExpenses([...expenses, newExpense])

  setTitle("")
  setAmount("")
  setCategory(categories[0])
  setExpenseDate(`${selectedMonth}-01`)
}

function changeMonth(direction) {
  const [year, month] = selectedMonth.split("-").map(Number)

  const currentDate = new Date(year, month - 1 + direction)

  const newYear = currentDate.getFullYear()
  const newMonth = String(currentDate.getMonth() + 1).padStart(2, "0")

  setSelectedMonth(`${newYear}-${newMonth}`)
  setIsAllTime(false)
}

function formatMonth(monthString) {
  const [year, month] = monthString.split("-").map(Number)
  const date = new Date(year, month - 1)

  return date.toLocaleString("en-US", {
    month: "short",
    year: "numeric",
  })
}

useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses))
}, [expenses])

useEffect(() => {
  localStorage.setItem("budget", budget)
}, [budget])

  if (!isLoggedIn) {
  return <Landing setUser={setUser} />
}

  return (
    
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        setUser={setUser}
      />
            <main className="main-content">
       <Topbar
          activePage={activePage}
          selectedMonth={selectedMonth}
          isAllTime={isAllTime}
          setIsAllTime={setIsAllTime}
          changeMonth={changeMonth}
          formatMonth={formatMonth}
          setShowExpenseForm={setShowExpenseForm}
        />
        {activePage === "Dashboard" && (
          <Dashboard      
            totalSpending={totalSpending}
            budget={budget}
            setBudget={setBudget}
            remaining={remaining}
            expenses={dashboardExpenses}
            categories={categories}
          />
        
        )}

        {showExpenseForm && (
          <ExpenseModal
            title={title}
            setTitle={setTitle}
            amount={amount}
            setAmount={setAmount}
            category={category}
            setCategory={setCategory}
            expenseDate={expenseDate}
            setExpenseDate={setExpenseDate}
            addExpense={addExpense}
            setShowExpenseForm={setShowExpenseForm}
          />
          )}

          {activePage === "Transactions" && (
            <Transactions
              expenses={dashboardExpenses}
              categories={categories}
              filterCategory={filterCategory}
              setFilterCategory={setFilterCategory}
              setShowExpenseForm={setShowExpenseForm}
            />
          )}

          {activePage === "Categories" && (
            <Categories
              expenses={dashboardExpenses}
              categories={categories}
            />
)}
      </main>
    </div>
  )
}

export default App