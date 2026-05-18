import { useState, useEffect } from 'react'
import { useAuth } from '@/features/auth/hooks/useAuth'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ users: 0, revenue: 0 })

  useEffect(() => {
    // Mock fetching dashboard stats
    setTimeout(() => {
      setStats({ users: 1024, revenue: 12345.67 })
    }, 500)
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Welcome back, {user?.name || 'User'}!</h1>
      <div className="grid grid-cols-2 gap-6 max-w-lg">
        <div className="p-6 bg-card rounded shadow text-center">
          <h2 className="text-xl font-semibold">Users</h2>
          <p className="text-4xl">{stats.users}</p>
        </div>
        <div className="p-6 bg-card rounded shadow text-center">
          <h2 className="text-xl font-semibold">Revenue</h2>
          <p className="text-4xl">${stats.revenue.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}
