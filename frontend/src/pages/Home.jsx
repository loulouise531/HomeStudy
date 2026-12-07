
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <header className="home-header">
        <h1>HomeStudy</h1>

        <nav>
          <Link to="/login">Sign In</Link>
          <Link to="/register" className="home-signup">
            Get Started
          </Link>
        </nav>
      </header>

      <main className="home-content">
        <section className="home-hero">
          <p className="home-tagline">YOUR STUDIES, ORGANIZED</p>

          <h2>
            Take control of your
            <span> academic journey.</span>
          </h2>

          <p>
            HomeStudy helps students organize assignments,
            manage deadlines, and stay on top of their
            academic workload — all in one place.
          </p>

          <div className="home-actions">
            <Link to="/register" className="home-primary-button">
              Get Started
            </Link>

            <Link to="/login" className="home-secondary-button">
              I already have an account
            </Link>
          </div>
        </section>

        <section className="home-features">
          <div className="feature-card">
            <h3>Manage Assignments</h3>
            <p>
              Create, update, and organize your academic
              assignments in one convenient place.
            </p>
          </div>

          <div className="feature-card">
            <h3>Track Deadlines</h3>
            <p>
              Keep track of upcoming due dates and
              prioritize your workload.
            </p>
          </div>

          <div className="feature-card">
            <h3>Stay Organized</h3>
            <p>
              Monitor assignment progress and keep
              your academic responsibilities organized.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
