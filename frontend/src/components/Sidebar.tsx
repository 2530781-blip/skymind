import React from 'react'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>SkyMind</h3>
      <nav>
        <ul>
          <li>Dashboard</li>
          <li>Mission Planner</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </nav>
      <div className="sidebar-footer">v0.5 scaffold</div>
    </aside>
  )
}
