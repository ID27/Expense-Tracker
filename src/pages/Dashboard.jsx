import SummaryCards from "../components/SummaryCards"
import Charts from "../components/Charts"
import RecentExpenses from "../components/RecentExpenses"
import BudgetProgress from "../components/BudgetProgress"

function Dashboard({ totalSpending, budget, setBudget, remaining, expenses, categories }) {
  return (
    <div>

      <SummaryCards
        totalSpending={totalSpending}
        budget={budget}
        setBudget={setBudget}
        remaining={remaining}
      />
      <BudgetProgress
        totalSpending={totalSpending}
        budget={budget}
        remaining={remaining}
        />
      <RecentExpenses expenses={expenses} />
      <Charts expenses={expenses} categories={categories} />
    </div>
  )
}

export default Dashboard