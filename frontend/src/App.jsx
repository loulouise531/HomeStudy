import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import {
  loginUser,
  registerUser,
  getCurrentUser,
  getAssignments,
  logoutUser,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  updateUser,
  deleteUser,
} from './api'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Assignments from './pages/Assignments'
import Profile from './pages/Profile'
import './App.css'

function App() {
  const navigate = useNavigate()
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user') || 'null')
  )
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [sessionChecking, setSessionChecking] = useState(
    Boolean(localStorage.getItem('token'))
  )
  const [showForm, setShowForm] = useState(false)
  const [formFields, setFormFields] = useState({
    title: '',
    description: '',
    courseName: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Not Started',
    editingAssignmentId: null,
  })
  useEffect(() => {
    const restoreSession = async () => {
      console.log('TOKEN CHECK:', token)
      if (!token) {
        setSessionChecking(false)
        return
      }
      try {
        const data = await getCurrentUser(token)
        setUser(data.user)
        localStorage.setItem('user', JSON.stringify(data.user))
        const assignmentData = await getAssignments(token)
        setAssignments(assignmentData.assignments)
      } catch (error) {
        console.error('Session restoration failed:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken(null)
        setUser(null)
        setAssignments([])
        setMessage('Your session expired. Please log in again.')
      } finally {
        setSessionChecking(false)
      }
    }
    restoreSession()
  }, [token])
  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const data = await loginUser({ email, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      setToken(data.token)
      setUser(data.user)
      setEmail('')
      setPassword('')
      setMessage('')
      navigate('/dashboard')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }
  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const data = await registerUser({ name, email, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      setToken(data.token)
      setUser(data.user)
      setName('')
      setEmail('')
      setPassword('')
      setMessage('')
      navigate('/dashboard')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }
  const handleLogout = async () => {
    try {
      await logoutUser(token)
    } catch (error) {
      console.error('Logout error:', error.message)
    }
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
    setAssignments([])
    setMessage('')
    navigate('/login')
  }
  const handleUpdateProfile = async (userData) => {
    const data = await updateUser(userData, token)
    setUser(data.user)
    localStorage.setItem('user', JSON.stringify(data.user))
    setMessage('')
    return data
  }
  const handleDeleteAccount = async () => {
    await deleteUser(token)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
    setAssignments([])
    setMessage('')
    navigate('/')
  }
  const resetAssignmentForm = () => {
    setFormFields({
      title: '',
      description: '',
      courseName: '',
      dueDate: '',
      priority: 'Medium',
      status: 'Not Started',
      editingAssignmentId: null,
    })
  }
  const handleCreateAssignment = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    const {
      title,
      description,
      courseName,
      dueDate,
      priority,
      status,
      editingAssignmentId,
    } = formFields
    const assignmentData = {
      title,
      description,
      courseName,
      dueDate,
      priority,
      status,
    }
    try {
      if (editingAssignmentId) {
        const data = await updateAssignment(
          editingAssignmentId,
          assignmentData,
          token
        )
        setAssignments((previous) =>
          previous.map((assignment) =>
            assignment._id === editingAssignmentId
              ? data.assignment
              : assignment
          )
        )
        setMessage('Assignment updated successfully!')
      } else {
        const data = await createAssignment(assignmentData, token)
        setAssignments((previous) => [
          ...previous,
          data.assignment,
        ])
        setMessage('Assignment created successfully!')
      }
      resetAssignmentForm()
      setShowForm(false)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }
  const handleEditAssignment = (assignment) => {
    setFormFields({
      title: assignment.title,
      description: assignment.description || '',
      courseName: assignment.courseName,
      dueDate: new Date(assignment.dueDate)
        .toISOString()
        .split('T')[0],
      priority: assignment.priority,
      status: assignment.status,
      editingAssignmentId: assignment._id,
    })
    setShowForm(true)
    setMessage('')
    navigate('/assignments')
  }
  const handleDeleteAssignment = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this assignment?'
    )
    if (!confirmed) return
    try {
      await deleteAssignment(id, token)
      setAssignments((previous) =>
        previous.filter((assignment) => assignment._id !== id)
      )
      setMessage('Assignment deleted successfully!')
    } catch (error) {
      setMessage(error.message)
    }
  }
  if (sessionChecking) {
    return <div className="auth-container">Loading HomeStudy...</div>
  }
  return (
    <>
      <Navbar user={user} handleLogout={handleLogout} />
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                handleSubmit={handleLogin}
                message={message}
              />
            )
          }
        />
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Register
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                handleSubmit={handleRegister}
                message={message}
              />
            )
          }
        />
        {/* Protected pages */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard
                user={user}
                assignments={assignments}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assignments"
          element={
            <ProtectedRoute user={user}>
              <Assignments
                assignments={assignments}
                loading={loading}
                message={message}
                showForm={showForm}
                setShowForm={setShowForm}
                handleCreateAssignment={handleCreateAssignment}
                handleEditAssignment={handleEditAssignment}
                handleDeleteAssignment={handleDeleteAssignment}
                formFields={formFields}
                setFormFields={setFormFields}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user}>
              <Profile
              user={user}
              onUpdateProfile={handleUpdateProfile}
              onDeleteAccount={handleDeleteAccount}
              />
            </ProtectedRoute>
          }
        />
        {/* Unknown URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App