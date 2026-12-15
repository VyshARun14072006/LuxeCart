import { Navigate } from 'react-router-dom'

function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem('token')

  let user = null

  try {
    user = JSON.parse(
      localStorage.getItem('luxecartUser')
    )
  } catch {
    user = null
  }

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedAdminRoute