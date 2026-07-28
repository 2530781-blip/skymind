import React from 'react'
import MapView from '../components/MapView'
import Sidebar from '../components/Sidebar'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main-area">
        <h2>Mission Planner — Dashboard</h2>
        <MapView />
      </main>
    </div>
  )
}
