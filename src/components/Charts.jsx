import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

function Charts({ expenses, categories }) {
  const chartData = categories.map((category) => {
    let total = 0

    expenses.forEach((expense) => {
      if (expense.category === category) {
        total += expense.amount
      }
    })

    return {
      name: category,
      amount: total,
    }
  })

  return (
    <section className="charts-section">
      <h2>Spending by Category</h2>

      <div className="chart-card">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default Charts