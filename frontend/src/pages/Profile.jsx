
import { useState } from 'react'

function Profile({ user, onUpdateProfile, onDeleteAccount }) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')
    setIsSaving(true)

    try {
      await onUpdateProfile({ name, email })
      setMessage('Your profile has been updated!')
      setIsEditing(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setName(user?.name || '')
    setEmail(user?.email || '')
    setMessage('')
    setError('')
    setIsEditing(false)
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete your account and all your assignments? This cannot be undone.'
    )

    if (confirmed) {
      try {
        await onDeleteAccount()
      } catch (err) {
        setError(err.message)
      }
    }
  }

  return (
    <main className="dashboard-content">
      <div className="dashboard-title">
        <h1>My Profile</h1>
        <p>Manage your HomeStudy account information.</p>
      </div>

      <section className="assignment-card">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        {isEditing ? (
          <form className="assignment-form" onSubmit={handleSave}>
            <label htmlFor="profile-name">Full Name</label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label htmlFor="profile-email">Email Address</label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>

            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </form>
        ) : (
          <>
            <h2>{user?.name}</h2>
            <p>Email: {user?.email}</p>
            <p>Account Type: Student</p>

            <button
              type="button"
              className="add-assignment-button"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          </>
        )}

        {message && <p className="auth-message">{message}</p>}
        {error && <p className="auth-message">{error}</p>}

        <div className="profile-danger-zone">
          <h3>Delete Account</h3>
          <p>
            Permanently delete your account and all associated assignments.
          </p>
          <button
            type="button"
            className="delete-account-button"
            onClick={handleDelete}
          >
            Delete My Account
          </button>
        </div>
      </section>
    </main>
  )
}

export default Profile
