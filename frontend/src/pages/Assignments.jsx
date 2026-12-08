function Assignments({
  assignments,
  loading,
  message,
  showForm,
  setShowForm,
  handleCreateAssignment,
  handleEditAssignment,
  handleDeleteAssignment,
  formFields,
  setFormFields,
}) {
  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <div>
          <h2>My Assignments</h2>
          <p>Keep track of your academic workload.</p>
        </div>
        <button
          className="add-assignment-button"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add Assignment'}
        </button>
      </div>
      {showForm && (
        <form
          className="assignment-form"
          onSubmit={handleCreateAssignment}
        >
          <h3>
            {formFields.editingAssignmentId
              ? 'Edit Assignment'
              : 'Create New Assignment'}
          </h3>
          <label>Assignment Title</label>
          <input
            value={formFields.title}
            onChange={(e) =>
              setFormFields({ ...formFields, title: e.target.value })
            }
            required
          />
          <label>Description</label>
          <textarea
            value={formFields.description}
            onChange={(e) =>
              setFormFields({ ...formFields, description: e.target.value })
            }
          />
          <label>Course Name</label>
          <input
            value={formFields.courseName}
            onChange={(e) =>
              setFormFields({ ...formFields, courseName: e.target.value })
            }
            required
          />
          <label>Due Date</label>
          <input
            type="date"
            value={formFields.dueDate}
            onChange={(e) =>
              setFormFields({ ...formFields, dueDate: e.target.value })
            }
            required
          />
          <label>Priority</label>
          <select
            value={formFields.priority}
            onChange={(e) =>
              setFormFields({ ...formFields, priority: e.target.value })
            }
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <label>Status</label>
          <select
            value={formFields.status}
            onChange={(e) =>
              setFormFields({ ...formFields, status: e.target.value })
            }
          >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Save Assignment'}
          </button>
        </form>
      )}
      {message && <p className="auth-message">{message}</p>}
      <div className="assignment-list">
        {assignments.length === 0 ? (
          <p>No assignments yet. Add your first assignment!</p>
        ) : (
          assignments.map((assignment) => (
            <div className="assignment-card" key={assignment._id}>
              <h3>{assignment.title}</h3>
              <p>{assignment.courseName}</p>
              <p>
                Due: {new Date(assignment.dueDate).toLocaleDateString()}
              </p>
              <p>Priority: {assignment.priority}</p>
              <p>Status: {assignment.status}</p>
              <div className="assignment-actions">
                <button
                  type="button"
                  className="edit-assignment-button"
                  onClick={() => handleEditAssignment(assignment)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="delete-assignment-button"
                  onClick={() => handleDeleteAssignment(assignment._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  )
}
export default Assignments