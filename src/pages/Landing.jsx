import { useState } from "react"
import dashboardScreenshot from "../assets/dashboard-screenshot.png"

const predefinedUser = {
  username: import.meta.env.VITE_DEMO_USERNAME,
  email: import.meta.env.VITE_DEMO_EMAIL,
  password: import.meta.env.VITE_DEMO_PASSWORD,
}

function Landing({ setUser }) {
  const [showLogin, setShowLogin] = useState(false)
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleLogin(e) {
    e.preventDefault()

    if (
      username === predefinedUser.username &&
      email === predefinedUser.email &&
      password === predefinedUser.password
    ) {
      setUser({
        username: predefinedUser.username,
        email: predefinedUser.email,
      })
    } else {
      setError("Wrong username, email, or password")
    }
  }

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <h2>ExpenseFlow</h2>
        <button onClick={() => setShowLogin(true)}>Sign in</button>
      </nav>

      <section className="landing-hero">
        <div className="landing-text">
          <p className="landing-badge">Smart expense dashboard</p>

          <h1>Track your money with clarity.</h1>

          <p>
            ExpenseFlow helps you monitor expenses, compare spending with your
            budget, filter transactions by month, and understand your habits.
          </p>

          <button onClick={() => setShowLogin(true)}>
            Start tracking
          </button>

          <small>
            Demo account: Ibrahima / ibrahima@email.com / 1234
          </small>
        </div>

       <div className="landing-preview">
        <img
            src={dashboardScreenshot}
            alt="ExpenseFlow dashboard preview"
            className="landing-screenshot"
        />
        </div>
      </section>

      {showLogin && (
        <div className="login-overlay">
          <form className="login-card" onSubmit={handleLogin}>
            <button
              type="button"
              className="login-close"
              onClick={() => setShowLogin(false)}
            >
              ×
            </button>

            <h2>Sign in</h2>
            <p>Use the demo credentials to open your dashboard.</p>

            {error && <div className="login-error">{error}</div>}

            <label>Username</label>
            <input
              type="text"
              placeholder="Ibrahima"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <label>Email</label>
            <input
              type="email"
              placeholder="ibrahima@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="1234"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-submit" type="submit">
              Enter dashboard
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default Landing