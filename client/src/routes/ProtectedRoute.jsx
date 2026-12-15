import { Navigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function ProtectedRoute({ children, admin = false }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="min-h-[50vh] grid place-items-center text-sm text-[#77766e]">Loading account…</div>
  if (!user) return <Navigate to={admin ? '/admin/login' : '/login'} replace state={{ from: location.pathname }} />
  if (admin && user.role !== 'admin') return <Navigate to="/admin/login" replace />
  return children
}
