import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import type { ReactNode } from 'react'

type ProtectedRouteProps = {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, authError } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#001a33] flex flex-col items-center justify-center gap-4">
        <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        <p className="text-white/60 text-sm">Loading...</p>
      </div>
    )
  }

  if (authError) {
    return (
      <div className="min-h-screen bg-[#001a33] flex flex-col items-center justify-center gap-4 p-6">
        <div className="text-red-400 text-center">
          <p className="font-bold mb-2">Authentication Error</p>
          <p className="text-sm">{authError}</p>
        </div>
        <button
          onClick={() => window.location.href = '/'}
          className="px-6 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
        >
          Go Home
        </button>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <>{children}</>
}
