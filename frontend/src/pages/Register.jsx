
import { Link } from 'react-router-dom'

function Register({
  name,
  setName,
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

        <h2>Create your account</h2>
        <p>Start organizing your academic journey.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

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
            placeholder="Create a password"
            required
          />

          {message && <p className="auth-message">{message}</p>}

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login">Sign In</Link>
        </p>

        <Link to="/" className="auth-back">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default Register
