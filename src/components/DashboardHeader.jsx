import React from 'react'
import './DashboardHeader.css'

const DashboardHeader = () => {
  return (
    <header className="dashboard-header glass-card">
      <div className="header-content">
        <div className="logo-section">
          <span className="logo-icon">⚡</span>
          <div>
            <h1 className="title">Walxd AI Dashboard</h1>
            <p className="subtitle">LinkedIn Campaign Manager · Vergesphere</p>
          </div>
        </div>
        
        <div className="status-badge">
          <span className="status-dot"></span>
          <span>Active Campaign</span>
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader
