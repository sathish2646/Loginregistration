import React from 'react'
import { useAuth } from '../context/UserContext'
import { Navigate } from 'react-router-dom'

const Dashboard = () => {
  const { user, logout, isLoggedIn } = useAuth()

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <section>
      {
        isLoggedIn ?( <div>
          <h1>Welcome {user.name}</h1>
          <h1>Role{user.role}</h1>
          <button onClick={logout}>Logout</button>
        </div>) : (
          <h1>Please Login To Continue</h1>
        )
      }
    </section>
  )
}

export default Dashboard
