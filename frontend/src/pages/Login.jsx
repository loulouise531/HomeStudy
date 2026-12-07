
import { Link } from 'react-router-dom'

function Login({
  email,
  setEmail,
  password,
  setPassword,
  handleSubmit,
  message,
}) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          HomeStudy
        </Link>

        <h2>Welcome back!</h2>
        <p>Sign in to continue managing your studies.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-button">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>

        <Link to="/" className="auth-back">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default Login