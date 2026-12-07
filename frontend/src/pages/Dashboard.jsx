
import { Link } from 'react-router-dom'

function Dashboard({ user, assignments }) {
  const totalAssignments = assignments.length

  const completedAssignments = assignments.filter(
    (assignment) => assignment.status === 'Completed'
  ).length

  const pendingAssignments = totalAssignments - completedAssignments

  return (
    <div className="dashboard-content">
      <section className="dashboard-welcome">
        <h2>Welcome back, {user.name}!</h2>
        <p>
          Here's an overview of your academic workload.
        </p>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Assignments</h3>
          <p>{totalAssignments}</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <p>{completedAssignments}</p>
        </div>

        <div className="stat-card">
          <h3>Remaining</h3>
          <p>{pendingAssignments}</p>
        </div>
      </section>

      <section className="dashboard-action">
        <h3>Stay on top of your studies.</h3>
        <p>
          View your assignments, manage deadlines,
          and track your progress.
        </p>

        <Link to="/assignments" className="home-primary-button">
          View My Assignments
        </Link>
      </section>
    </div>
  )
}

export default Dashboard